# Checklist E1-E4 and E6: proves which tag the installer landed on, per tag and against the bytes
# (lesson v6-an-agent-can-publish-a-release-but-must-prove-which-tag-the-asset-landed-on). Read-only: GETs against
# the public GitHub API, no token. E5 (readRelease on this JSON) is done separately from the worktree's v6 folder.
#   powershell -NoProfile -ExecutionPolicy Bypass -File release-proof.ps1 -Version 6.3.0 -Previous 6.2.1 -PreviousBytes <size from preflight.txt>
# Writes its own report, <K>\proof.txt. Exit 1 if any check fails.
param(
  [Parameter(Mandatory)][ValidatePattern('^\d+\.\d+\.\d+$')][string]$Version,
  [Parameter(Mandatory)][ValidatePattern('^\d+\.\d+\.\d+$')][string]$Previous,
  [Parameter(Mandatory)][long]$PreviousBytes,
  [string]$KeepDir
)
$api = 'https://api.github.com/repos/AnfalHaider/Unified-Messenger/releases'
$tag = "v$Version"
if (-not $KeepDir) {
  $common  = (git -C $PSScriptRoot rev-parse --path-format=absolute --git-common-dir) | Select-Object -First 1
  $KeepDir = Join-Path (Split-Path $common -Parent) "v6\dist\release-$Version"
}
$out   = Join-Path $KeepDir 'proof.txt'
$setup = Join-Path $KeepDir 'UnifiedMessenger6Setup.exe'
$hdr   = @{ 'User-Agent' = 'um-release-ops'; Accept = 'application/vnd.github+json' }
$lines = @("started: $(Get-Date -Format 'HH:mm:ss')", "tag: $tag  previous: v$Previous")
$fail  = $false
function Check($name, $ok, $detail) {
  $script:lines += "$(if ($ok) { 'PASS' } else { 'FAIL' })  $name  $detail"
  if (-not $ok) { $script:fail = $true }
}

$local = (Get-Item $setup).Length
$lines += "local installer: $local bytes (the kept copy)"
$latest = Invoke-RestMethod -Uri "$api/latest" -Headers $hdr
Check 'E1 latest is the new tag' ($latest.tag_name -eq $tag) "tag_name=$($latest.tag_name)"
Check 'E2 not a draft or pre-release' (-not $latest.draft -and -not $latest.prerelease) "draft=$($latest.draft) prerelease=$($latest.prerelease)"
$asset = @($latest.assets | Where-Object { $_.name -eq 'UnifiedMessenger6Setup.exe' })
Check 'E3 one Setup asset, same size as the local build' ($asset.Count -eq 1 -and $asset[0].size -eq $local) "asset size=$($asset[0].size)"
Check 'E3 download url is this tag on github.com' ($asset.Count -eq 1 -and $asset[0].browser_download_url -like "https://github.com/AnfalHaider/Unified-Messenger/releases/download/$tag/*") "$($asset[0].browser_download_url)"
$prev = Invoke-RestMethod -Uri "$api/tags/v$Previous" -Headers $hdr
$pa = @($prev.assets | Where-Object { $_.name -eq 'UnifiedMessenger6Setup.exe' })
Check "E4 v$Previous kept its own installer (size as recorded before)" ($pa.Count -eq 1 -and $pa[0].size -eq $PreviousBytes) "size=$($pa[0].size) expected=$PreviousBytes"
Check "E4 the two tags differ in size" ($pa.Count -eq 1 -and $asset.Count -eq 1 -and $pa[0].size -ne $asset[0].size) "$($pa[0].size) vs $($asset[0].size)"
$body = "$($latest.body)"
$lines += '--- E6 body, for the eye: each bullet must be one whole line ---'
$lines += ($body -split "`n" | ForEach-Object { $_.TrimEnd() })
$lines += "RESULT: $(if ($fail) { 'FAIL - go to Recovery in docs/release-checklist.md' } else { 'all passed' })"
$lines += "finished: $(Get-Date -Format 'HH:mm:ss')"
Set-Content -Path $out -Value $lines -Encoding utf8
if ($fail) { exit 1 }
