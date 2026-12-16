#!/usr/bin/env bash
# BR-01 and D-26, checked against a real production build (CI runs this after the unit tests).
# Every public page is rendered on request, so this builds the site, serves it the way Cloudflare will,
# and fetches each page in both languages: each must load, and none may show unverified content.
set -euo pipefail
PORT=4329
BASE="http://localhost:$PORT"
PAGES="/ /mass-times/ /mass-times/livestream/ /our-parish/ /our-parish/history/ /our-parish/mission/ /parish-life/
/parish-life/bulletin/ /parish-life/faith-formation/ /parish-life/parish-groups/ /parish-life/news/ /parish-life/events/
/parish-life/gallery/ /prayer-cards/ /contact/"

wait_for() { for _ in $(seq 1 90); do curl -fs -o /dev/null "$1" && return 0; sleep 1; done; echo "Server did not start"; return 1; }

# 1. The local database needs its tables: the dev server applies migrations/*.sql on its first request.
npx astro dev --background --port "$PORT" > /dev/null
wait_for "$BASE/" || { npx astro dev logs; exit 1; }
npx astro dev stop > /dev/null

# 2. The production build, served locally.
npm run build > /tmp/vilna-build.log 2>&1 || { cat /tmp/vilna-build.log; exit 1; }
npx astro preview --background --port "$PORT" > /dev/null
trap 'npx astro preview stop > /dev/null 2>&1 || true' EXIT
wait_for "$BASE/" || { npx astro preview logs; exit 1; }

fail=0
for lang in en vi; do
  for page in $PAGES; do
    html=$(curl -s -H "cookie: lang=$lang" -w '\n%{http_code}' "$BASE$page")
    code=${html##*$'\n'}
    if [ "$code" != 200 ]; then echo "$lang $page: HTTP $code"; fail=1; continue; fi
    if ! grep -q "<html lang=\"$lang\"" <<< "$html"; then echo "$lang $page: wrong language"; fail=1; fi
    if grep -q -e "has not been verified by the parish yet" -e "\[Street" -e "\[Pastor" -e "Draft prayer" <<< "$html"; then
      echo "$lang $page: unverified content leaked into the production build"; fail=1
    fi
  done
done
# D-26: the language prefix only switches the language; the homepage has one address.
[ "$(curl -s -o /dev/null -w '%{http_code} %{redirect_url}' "$BASE/vi/contact/")" = "302 $BASE/contact/" ] || { echo "/vi/contact/ should redirect to /contact/"; fail=1; }
[ "$(curl -s -o /dev/null -w '%{http_code} %{redirect_url}' "$BASE/home/")" = "301 $BASE/" ] || { echo "/home/ should redirect to /"; fail=1; }
[ "$fail" = 0 ] && echo "Live build check passed: $(wc -w <<< "$PAGES") pages in English and Vietnamese."
exit "$fail"
