$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
if (-not (Test-Path '.git')) { git init }
Write-Host 'Installing dependencies and setting up Husky...' -ForegroundColor Cyan
npm install --legacy-peer-deps
if ($LASTEXITCODE -ne 0) { throw 'npm install failed' }
Write-Host 'Formatting existing code...' -ForegroundColor Cyan
npm run format
if ($LASTEXITCODE -ne 0) { throw 'Prettier format failed' }
foreach ($script in @('format:check','lint','test:ci','build')) {
  Write-Host "Running $script ..." -ForegroundColor Cyan
  npm run $script
  if ($LASTEXITCODE -ne 0) { throw "$script failed; fix this before submitting" }
}
Write-Host 'All checks passed! Next: verify Docker, commit, push to GitHub, submit.' -ForegroundColor Green
