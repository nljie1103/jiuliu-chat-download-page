$ErrorActionPreference = 'Stop'
Set-Location (Resolve-Path (Join-Path $PSScriptRoot '..'))
docker compose up -d --build
if ($LASTEXITCODE -ne 0) { throw 'docker compose startup failed' }
Write-Host 'Local site: http://127.0.0.1:18080/'
Write-Host 'For FIRST install: docker compose exec web php admin/init.php'
Write-Host 'Local admin: http://127.0.0.1:18080/admin/'
Write-Host 'Public hosting requires an HTTPS reverse proxy.'
