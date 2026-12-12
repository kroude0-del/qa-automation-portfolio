#!/usr/bin/env bash
# Runs Playwright in the official Linux image against the local Docker Toolshop.
# MO official results come from Linux WebKit (Windows WebKit is reference only).
#
#   scripts/toolshop.sh up sprint5           # start Toolshop first
#   scripts/test-linux.sh                    # tests/main and the seed, PC and MO
#   scripts/test-linux.sh --project=MO       # same, MO only
#   scripts/test-linux.sh tests/main --project=MO
#
# The container joins the toolshop network. The UI calls the API at
# localhost:8091, so a small proxy inside the container forwards
# localhost:4200 -> angular-ui:4200 and localhost:8091 -> web:80.
# Results: playwright-report/ and test-results/ in the repository. For a JSON report:
#   PLAYWRIGHT_JSON_OUTPUT_NAME=results.json scripts/test-linux.sh --reporter=list,json
set -euo pipefail

cd "$(dirname "$0")/.."
REPO_DIR=$(pwd -W 2>/dev/null || pwd)   # Windows path under Git Bash, POSIX path elsewhere
PW_VERSION=$(node -p "require('@playwright/test/package.json').version")
IMAGE="mcr.microsoft.com/playwright:v${PW_VERSION}-noble"
NETWORK=toolshop_default

if ! docker network inspect "$NETWORK" >/dev/null 2>&1; then
  echo "Toolshop is not running. Start it with: scripts/toolshop.sh up sprint5" >&2
  exit 1
fi

# Test account created by scripts/toolshop.sh (not committed)
if [ -f docker/toolshop/.env.test ]; then
  set -a; source docker/toolshop/.env.test; set +a
fi

# Without a test path (only options such as --project=MO), run the Toolshop TS
has_path=false
for arg in "$@"; do
  case "$arg" in -*) ;; *) has_path=true ;; esac
done
if [ "$has_path" = false ]; then
  set -- tests/main tests/seed.spec.ts "$@"
fi

PROXY='const net = require("net");
for (const [port, host, target] of [[4200, "angular-ui", 4200], [8091, "web", 80]]) {
  net.createServer((client) => {
    const upstream = net.connect(target, host);
    client.pipe(upstream).pipe(client);
    upstream.on("error", () => client.destroy());
    client.on("error", () => upstream.destroy());
  }).listen(port, "127.0.0.1");
}'

MSYS_NO_PATHCONV=1 docker run --rm --network "$NETWORK" --ipc=host \
  -v "$REPO_DIR:/work" -w /work \
  -e BASE_URL=http://localhost:4200 \
  -e TOOLSHOP_EMAIL -e TOOLSHOP_PASSWORD -e CI \
  -e PLAYWRIGHT_HTML_OPEN=never -e PLAYWRIGHT_JSON_OUTPUT_NAME \
  -e PROXY="$PROXY" \
  "$IMAGE" \
  bash -c 'node -e "$PROXY" & sleep 1; npx playwright test "$@"' bash "$@"
