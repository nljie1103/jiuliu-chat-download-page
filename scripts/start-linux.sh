#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
if ! command -v docker >/dev/null 2>&1; then
  echo 'Docker is not installed. Install Docker Engine and Compose plugin first.' >&2; exit 1
fi
docker compose up -d --build
printf '\nWebsite: http://127.0.0.1:18080/\n'
printf 'For FIRST install, set admin password:\n  docker compose exec web php admin/init.php\n'
printf 'Then visit http://127.0.0.1:18080/admin/ locally. Public hosting requires HTTPS.\n'
