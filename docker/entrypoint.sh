#!/bin/sh
set -eu
mkdir -p /var/www/html/app /var/www/html/admin/private
# Only writable data folders, never change permissions on code.
chown www-data:www-data /var/www/html/app /var/www/html/admin/private
chmod 750 /var/www/html/admin/private || true
exec docker-php-entrypoint "$@"
