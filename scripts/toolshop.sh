#!/usr/bin/env bash
# Local Toolshop environment for the Playwright TS (Docker).
#
#   scripts/toolshop.sh up [sprint5|sprint5-with-bugs]   start, seed, add test data, create test account
#   scripts/toolshop.sh down                             stop and remove containers and volumes
#   scripts/toolshop.sh reset                            re-seed the database and test data
#
# Then run tests against it:
#   set -a; source docker/toolshop/.env.test; set +a
#   BASE_URL=http://localhost:4200 npx playwright test tests/main
set -euo pipefail

cd "$(dirname "$0")/.."
COMPOSE=(docker compose -f docker/toolshop/compose.yml)
API_URL=http://localhost:8091
UI_URL=http://localhost:4200

wait_for() { # url timeout_seconds
  local url=$1 timeout=$2 start=$SECONDS
  until [ "$(curl -s -o /dev/null -w '%{http_code}' "$url")" = 200 ]; do
    if (( SECONDS - start > timeout )); then
      echo "timeout waiting for $url" >&2
      return 1
    fi
    sleep 2
  done
}

seed() {
  "${COMPOSE[@]}" exec -T laravel-api php artisan migrate:fresh --seed --force >/dev/null
  # The API caches lists (brands, categories, products); clear it so new seed IDs are served
  "${COMPOSE[@]}" exec -T laravel-api php artisan cache:clear >/dev/null 2>&1
  wait_for "$API_URL/status" 120
  node scripts/toolshop-data.mjs "$API_URL"
}

case "${1:-}" in
  up)
    export SPRINT=${2:-${SPRINT:-sprint5}}
    echo "starting Toolshop $SPRINT"
    "${COMPOSE[@]}" down -v --remove-orphans >/dev/null 2>&1 || true
    "${COMPOSE[@]}" up -d --quiet-pull
    seed
    wait_for "$UI_URL" 300
    echo "ready: UI $UI_URL, API $API_URL ($SPRINT)"
    ;;
  reset)
    seed
    ;;
  down)
    "${COMPOSE[@]}" down -v --remove-orphans
    ;;
  *)
    sed -n '2,10p' "$0"
    exit 1
    ;;
esac
