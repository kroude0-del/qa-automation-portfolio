# -*- coding: utf-8 -*-
"""Playwright JSON 결과를 TC 엑셀의 PC / MO 결과 칸에 기입한다.

    pip install -r scripts/requirements.txt
    python scripts/tc-results.py --results results.json --target "sprint5-with-bugs, image 2.5"

- TS 제목의 [시트명-No]로 TC 행을 찾는다 (행 = 12 + No).
- 결과: 통과 → Pass, "PC N/A"/"MO N/A"로 skip → N/A, 실패 → Fail.
  실패한 단계가 "사전 조건"으로 시작하는 test.step이면 Block (사전 조건 단계 실패).
  그 밖의 skip(테스트 계정 미확보 등)과 TS가 없는 TC는 그대로 둔다 (No Run 유지).
- Fail·Block 행: 비고에 "결과: ..." 한 줄(결함명 기준), BTS에 이슈 주소. 결함은 reports/defects-main.json에서 찾는다.
  issue가 null인 항목(이슈 미등록 결함 의심, 구현 차이)은 비고만 쓰고 BTS는 비운다.
- 상단 Test Build 칸에 실행 대상을 적는다.
- 공식 결과는 결함 버전을 Linux(scripts/test-linux.sh)에서 실행한 결과만 기입한다.
- openpyxl이 버리는 데이터 막대 x14 설정은 양식(docs/templates/tc-template.xlsx)에서 다시 넣는다.
"""
import argparse, datetime, glob, json, posixpath, re, shutil, sys, uuid, zipfile
from collections import Counter, defaultdict

import openpyxl
import openpyxl.utils

PC_COL, MO_COL, BTS_COL, NOTE_COL = 10, 11, 12, 13   # J, K, L, M
FIRST_ROW = 13
RESULT_PREFIX = '결과:'
PROJECT_COL = {'PC': PC_COL, 'MO': MO_COL}
BTS_WIDTH = 34   # 이슈 주소가 줄바꿈되어 들어가는 너비


def text_lines(text, width):
    """열 너비(문자 수)에 맞춰 줄바꿈될 줄 수 추정. 한글 등 전각 문자는 2칸."""
    if text is None or str(text).startswith('='):
        return 1
    usable = max((width or 8.43) - 1.5, 1)
    total = 0
    for para in str(text).split('\n'):
        w = sum(2.0 if ord(ch) > 0x2E80 else 1.1 for ch in para)
        total += max(1, -(-w // usable))
    return int(total)


def fit_row_height(ws, row):
    lines = 1
    for col in range(2, 17):
        letter = openpyxl.utils.get_column_letter(col)
        lines = max(lines, text_lines(ws.cell(row, col).value, ws.column_dimensions[letter].width))
    ws.row_dimensions[row].height = max(17.0, 13.5 * lines + 4)


def parse_args():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--results', required=True, help='Playwright JSON 결과 (reporter=json)')
    ap.add_argument('--tc', help='TC 엑셀 (기본: tc/ 아래 가장 최근 *_TC_*.xlsx)')
    ap.add_argument('--defects', default='reports/defects-main.json', help='결함 등록부')
    ap.add_argument('--template', default='docs/templates/tc-template.xlsx')
    ap.add_argument('--target', required=True, help='실행 대상 (예: "sprint5-with-bugs, image 2.5")')
    ap.add_argument('--date', default=datetime.date.today().strftime('%y. %m. %d'), help='실행일 (yy. mm. dd)')
    return ap.parse_args()


def read_results(path):
    """(시트, No, 프로젝트) -> (상태, 실패 단계 제목)"""
    report = json.load(open(path, encoding='utf-8'))
    out = {}

    def failed_step(steps):
        for s in steps or []:
            if s.get('error'):
                return s.get('title', '')
        return ''

    def visit(suite):
        for s in suite.get('suites', []):
            visit(s)
        for spec in suite.get('specs', []):
            m = re.match(r'\[(.+)-(\d+)\]', spec['title'])
            if not m:
                continue
            sheet, no = m.group(1), int(m.group(2))
            for t in spec['tests']:
                res = t['results'][-1] if t['results'] else {}
                status = t['status']  # expected | unexpected | flaky | skipped
                if status in ('expected', 'flaky'):
                    value, step = 'Pass', ''
                elif status == 'skipped':
                    reasons = ' '.join(a.get('description', '') for a in t.get('annotations', []))
                    value, step = ('N/A', '') if re.search(r'\b(PC|MO) N/A', reasons) else (None, '')
                else:
                    step = failed_step(res.get('steps'))
                    value = 'Block' if step.startswith('사전 조건') else 'Fail'
                out[(sheet, no, t['projectName'])] = (value, step)

    for s in report.get('suites', []):
        visit(s)
    return out


def load_defects(path):
    data = json.load(open(path, encoding='utf-8'))
    by_key = {}
    for d in data['defects']:
        for key in d['tcs']:            # "01_공통영역-10@PC"
            by_key[key] = d
    return by_key, {d['issue'] for d in data['defects'] if d.get('issue')}


def sheet_parts(zf):
    wbx = zf.read('xl/workbook.xml').decode('utf-8')
    rels = zf.read('xl/_rels/workbook.xml.rels').decode('utf-8')
    rmap = {}
    for m in re.finditer(r'<Relationship [^>]*>', rels):
        tag = m.group(0)
        rmap[re.search(r'Id="([^"]+)"', tag).group(1)] = re.search(r'Target="([^"]+)"', tag).group(1)
    out = {}
    for m in re.finditer(r'<sheet [^>]*>', wbx):
        tag = m.group(0)
        name = re.search(r'name="([^"]+)"', tag).group(1).replace('&amp;', '&')
        target = rmap[re.search(r'r:id="([^"]+)"', tag).group(1)]
        out[name] = target.lstrip('/') if target.startswith('/') else posixpath.normpath('xl/' + target)
    return out


def reinject_databar(path, template):
    """양식 tc1 시트의 Rate 데이터 막대(x14 확장 포함)를 TC 시트 XML에 다시 넣는다."""
    with zipfile.ZipFile(template) as tz:
        tx = tz.read(sheet_parts(tz)['tc1']).decode('utf-8')
    cf = re.search(r'<conditionalFormatting sqref="F5:F9">.*?</conditionalFormatting>', tx, re.S).group(0)
    ext = re.search(r'<extLst><ext uri="\{78C0D931-6437-407d-A8EE-F0AAD7539E65\}".*?</extLst>', tx, re.S).group(0)
    gid = re.search(r'<x14:id>(\{[^}]+\})</x14:id>', cf).group(1)
    tmp = path + '.tmp'
    count = 0
    with zipfile.ZipFile(path) as zin, zipfile.ZipFile(tmp, 'w', zipfile.ZIP_DEFLATED) as zout:
        targets = {v for k, v in sheet_parts(zin).items() if re.match(r'\d\d_', k) and not k.startswith('00_')}
        for item in zin.infolist():
            data = zin.read(item.filename)
            if item.filename in targets:
                x = data.decode('utf-8')
                x = re.sub(r'<conditionalFormatting sqref="F5:F9">.*?</conditionalFormatting>', '', x, flags=re.S)
                x = re.sub(r'<extLst>.*?</extLst>(?=</worksheet>)', '', x, flags=re.S)
                new = '{' + str(uuid.uuid4()).upper() + '}'
                prio = max([int(p) for p in re.findall(r'priority="(\d+)"', x)] or [0]) + 1
                block = re.sub(r'priority="\d+"', f'priority="{prio}"', cf.replace(gid, new))
                anchor = x.find('<conditionalFormatting')
                if anchor < 0:
                    anchor = x.find('<dataValidations')
                x = x[:anchor] + block + x[anchor:]
                x = x.replace('</worksheet>', ext.replace(gid, new) + '</worksheet>')
                data = x.encode('utf-8')
                count += 1
            zout.writestr(item, data)
    shutil.move(tmp, path)
    return count


def main():
    args = parse_args()
    tc_path = args.tc or sorted(glob.glob('tc/*_TC_*.xlsx'))[-1]
    results = read_results(args.results)
    defects, issue_urls = load_defects(args.defects)

    wb = openpyxl.load_workbook(tc_path)
    by_row = defaultdict(dict)                  # (sheet, no) -> {project: (value, step)}
    for (sheet, no, project), v in results.items():
        if sheet not in wb.sheetnames:
            print(f'warning: sheet not in TC file: {sheet}', file=sys.stderr)
            continue
        by_row[(sheet, no)][project] = v

    counts = defaultdict(Counter)
    warnings = []
    for sheet in {s for s, _ in by_row}:   # 행 높이를 계산하기 전에 BTS 열 너비부터 맞춘다
        ws = wb[sheet]
        ws.column_dimensions[openpyxl.utils.get_column_letter(BTS_COL)].width = BTS_WIDTH
        ws['G5'] = f'PC - {args.target}, Linux Chromium 1280, {args.date}\nMO - {args.target}, Linux WebKit 390, {args.date}'

    for (sheet, no), per_project in sorted(by_row.items()):
        ws = wb[sheet]
        row = FIRST_ROW + no - 1
        note_lines = [ln for ln in str(ws.cell(row, NOTE_COL).value or '').split('\n')
                      if ln and not ln.startswith(RESULT_PREFIX)]
        bts = [u for u in str(ws.cell(row, BTS_COL).value or '').split('\n') if u and u not in issue_urls]
        groups, urls = {}, []                   # (판정, 결함 설명) -> [프로젝트]
        for project in ('PC', 'MO'):
            if project not in per_project:
                continue
            value, step = per_project[project]
            if value is None:
                continue
            ws.cell(row, PROJECT_COL[project]).value = value
            counts[sheet][f'{project} {value}'] += 1
            key = f'{sheet}-{no}@{project}'
            defect = defects.get(key)
            if value in ('Fail', 'Block'):
                if defect:
                    groups.setdefault((value, f"{defect['id']} {defect['name']}"), []).append(project)
                    if defect.get('issue'):         # issue가 null이면 이슈 미등록(제품 결함 의심) 또는 구현 차이
                        urls.append(defect['issue'])
                else:
                    groups.setdefault((value, '원인 미분류 (리포트 확인 필요)'), []).append(project)
                    warnings.append(f'{key}: {value} but not in {args.defects}')
            elif defect:
                warnings.append(f'{key}: {value} but registered as {defect["id"]}')
        if groups:
            parts = [f"{'·'.join(projects)} {value} - {text}" for (value, text), projects in groups.items()]
            note_lines.append(RESULT_PREFIX + ' ' + ' / '.join(parts))
        ws.cell(row, NOTE_COL).value = '\n'.join(note_lines) or None
        unique_urls = list(dict.fromkeys(urls))
        ws.cell(row, BTS_COL).value = '\n'.join(bts + unique_urls) or None
        ws.cell(row, BTS_COL).hyperlink = unique_urls[0] if unique_urls else None
        fit_row_height(ws, row)

    wb.calculation.fullCalcOnLoad = True
    wb.save(tc_path)
    n = reinject_databar(tc_path, args.template)

    print(f'{tc_path}: results written (data bar settings restored in {n} sheets)')
    for sheet, c in sorted(counts.items()):
        print(f'  {sheet}: ' + ', '.join(f'{k} {v}' for k, v in sorted(c.items())))
    for w in warnings:
        print('warning:', w, file=sys.stderr)
    return 1 if warnings else 0


if __name__ == '__main__':
    sys.exit(main())
