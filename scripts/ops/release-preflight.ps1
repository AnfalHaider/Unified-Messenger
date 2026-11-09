# Checklist B2/B3: gh is signed in, the tag and release are new, and the previous release's installer size is on
# record. Publishes and pushes nothing. Run through Win32_Process (gh's login lives in the owner's real %APPDATA%):
#   powershell -NoProfile -ExecutionPolicy Bypass -File release-preflight.ps1 -Version 6.3.0 -Previous 6.2.1
# Writes its own report, <K>\preflight.txt (K = v6\dist\release-<Version> in the main checkout); a missing report
# means it did not run. Exit 1 means: stop, do not release.
param(
  [Parameter(Mandatory)][ValidatePattern('^\d+\.\d+\.\d+$')][string]$Version,
  [Parameter(Mandatory)][ValidatePattern('^\d+\.\d+\.\d+$')][string]$Previous,
  [string]$KeepDir
)
$repo = 'AnfalHaider/Unified-Messenger'
$tag  = "v$Version"
if (-not $KeepDir) {
  $common  = (git -C $PSScriptRoot rev-parse --path-format=absolute --git-common-dir) | Select-Object -First 1
  $KeepDir = Join-Path (Split-Path $common -Parent) "v6\dist\release-$Version"
}
New-Item -ItemType Directory -Force -Path $KeepDir | Out-Null
$out = Join-Path $KeepDir 'preflight.txt'
$gh  = (Get-Command gh -ErrorAction SilentlyContinue).Source
if (-not $gh) { $gh = "$env:LOCALAPPDATA\Microsoft\WinGet\Links\gh.exe" }
function Redact($t) { $t | ForEach-Object { "$_" -replace '[A-Za-z0-9_]{20,}', '<redacted>' } }

$lines = @("started: $(Get-Date -Format 'HH:mm:ss')", "version: $Version  previous: $Previous", '--- auth ---')
$lines += Redact (& $gh auth status 2>&1)
if ($LASTEXITCODE -ne 0) {
  $lines += 'NOT SIGNED IN - nothing may be published.'
  Set-Content -Path $out -Value $lines -Encoding utf8; exit 1
}
$stop = $false
$lines += '--- latest releases ---'
$list = Redact (& $gh release list --repo $repo --limit 3 2>&1)
$lines += $list
if (-not ($list | Select-Object -First 1) -or ("$($list | Select-Object -First 1)" -notmatch "v$([regex]::Escape($Previous))\s+Latest")) {
  $lines += "STOP: v$Previous is not Latest."; $stop = $true
}
$lines += "--- is $tag already a tag or a release? ---"
$remote = git -C $PSScriptRoot ls-remote --tags origin $tag   # -C: a Win32_Process shell does not start in the repo
if ($remote) { $lines += "STOP: tag exists on origin: $remote"; $stop = $true } else { $lines += 'no such tag on origin: ok' }
$view = & $gh release view $tag --repo $repo 2>&1
if ($LASTEXITCODE -eq 0) { $lines += "STOP: release $tag already exists."; $stop = $true } else { $lines += 'no such release: ok' }
$lines += "--- v$Previous asset size on record (needed by the proof, E4) ---"
# Parsed from JSON, not a Go template: the template prints a size as 1.44605339e+08.
$prevJson = (& $gh release view "v$Previous" --repo $repo --json tagName,isDraft,assets 2>&1) | Out-String | ConvertFrom-Json
foreach ($a in $prevJson.assets) { $lines += "v$Previous draft=$($prevJson.isDraft) | $($a.name) $([int64]$a.size) bytes" }
$lines += $(if ($stop) { 'RESULT: STOP' } else { 'RESULT: clear' })
$lines += "finished: $(Get-Date -Format 'HH:mm:ss')"
Set-Content -Path $out -Value $lines -Encoding utf8
if ($stop) { exit 1 }
