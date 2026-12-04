# Adds a Windows Defender exclusion for the Next.js build output directory.
#
# Why: on Windows, `next dev` writes temp files inside .next and then renames
# them over existing manifests. Windows Defender's real-time protection can
# briefly lock those files, which makes the rename fail with:
#   Error: EPERM: operation not permitted, rename ... -> ...
# Next.js retries, but on a cold start it can give up and return a 500.
#
# Run this once from an elevated PowerShell (Run as Administrator):
#   npm run fix:windows
#
# The exclusion only covers the generated .next folder, so your source code
# is still scanned.

$ErrorActionPreference = "Stop"

$projectRoot = Split-Path -Parent $PSScriptRoot
$nextDir = Join-Path $projectRoot ".next"

$isAdmin = ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole(
  [Security.Principal.WindowsBuiltInRole]::Administrator
)

if (-not $isAdmin) {
  Write-Host "This script must be run from an elevated PowerShell." -ForegroundColor Yellow
  Write-Host "Right-click PowerShell -> 'Run as Administrator', then run: npm run fix:windows" -ForegroundColor Yellow
  exit 1
}

if (-not (Get-Command Add-MpPreference -ErrorAction SilentlyContinue)) {
  Write-Host "Windows Defender cmdlets are not available on this machine." -ForegroundColor Yellow
  Write-Host "Add a manual exclusion for this folder instead: $nextDir"
  exit 1
}

if (-not (Test-Path -LiteralPath $nextDir)) {
  New-Item -ItemType Directory -Path $nextDir | Out-Null
}

$alreadyExcluded = @((Get-MpPreference).ExclusionPath) -contains $nextDir

if ($alreadyExcluded) {
  Write-Host "Already excluded from Windows Defender: $nextDir"
} else {
  Add-MpPreference -ExclusionPath $nextDir
  Write-Host "Added Windows Defender exclusion: $nextDir" -ForegroundColor Green
}

Write-Host ""
Write-Host "Done. Restart the dev server: npm run dev"
