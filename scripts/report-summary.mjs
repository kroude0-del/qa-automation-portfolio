// Turns a Playwright JSON report into a Markdown table of results per project.
//   node scripts/report-summary.mjs results.json "title" >> "$GITHUB_STEP_SUMMARY"
import { readFileSync } from 'node:fs';

const [file = 'results.json', title = 'Playwright results'] = process.argv.slice(2);
const report = JSON.parse(readFileSync(file, 'utf8'));

const rows = new Map(); // project -> counts
const failed = [];

function visit(suite) {
  for (const s of suite.suites ?? []) visit(s);
  for (const spec of suite.specs ?? []) {
    for (const t of spec.tests ?? []) {
      const project = t.projectName || '(default)';
      const c = rows.get(project) ?? { passed: 0, failed: 0, flaky: 0, skipped: 0 };
      // status: expected | unexpected | flaky | skipped
      if (t.status === 'expected') c.passed++;
      else if (t.status === 'flaky') c.flaky++;
      else if (t.status === 'skipped') c.skipped++;
      else {
        c.failed++;
        failed.push(`${project} | ${spec.title}`);
      }
      rows.set(project, c);
    }
  }
}
for (const s of report.suites ?? []) visit(s);

const out = [`### ${title}`, '', '| 프로젝트 | 통과 | 실패 | flaky | skip |', '|---|---:|---:|---:|---:|'];
const total = { passed: 0, failed: 0, flaky: 0, skipped: 0 };
for (const [project, c] of [...rows].sort()) {
  out.push(`| ${project} | ${c.passed} | ${c.failed} | ${c.flaky} | ${c.skipped} |`);
  for (const k of Object.keys(total)) total[k] += c[k];
}
out.push(`| **합계** | **${total.passed}** | **${total.failed}** | **${total.flaky}** | **${total.skipped}** |`, '');
if (failed.length) {
  out.push('<details><summary>실패한 테스트</summary>', '', ...failed.sort().map((f) => `- ${f}`), '', '</details>', '');
}
console.log(out.join('\n'));
