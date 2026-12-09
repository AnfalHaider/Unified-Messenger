# Checklist G2, install half: installs the file that was UPLOADED to the release (downloaded from the tag into its own
# folder under K), not the one in dist, so what is proved is what a customer gets. Run through Win32_Process: the
# agent's shell is sandboxed and an install started there lands where the Start Menu shortcut never looks.
#   powershell -NoProfile -ExecutionPolicy Bypass -File release-install.ps1 -Version 6.3.0
# Writes its own report, <K>\install.txt, and Inno's log, <K>\inno.log. This ends and replaces the owner's running
# app (an ordinary step here, but see lesson 'force kill': the installer waits for the shutdown, up to two minutes).
param(
  [Parameter(Mandatory)][ValidatePattern('^\d+\.\d+\.\d+$')][string]$Version,
  [string]$KeepDir
)
$tag = "v$Version"
if (-not $KeepDir) {
  $common  = (git -C $PSScriptRoot rev-parse --path-format=absolute --git-common-dir) | Select-Object -First 1
  $KeepDir = Join-Path (Split-Path $common -Parent) "v6\dist\release-$Version"
}
$out = Join-Path $KeepDir 'install.txt'
$dl  = Join-Path $KeepDir 'downloaded'
$gh  = (Get-Command gh -ErrorAction SilentlyContinue).Source
if (-not $gh) { $gh = "$env:LOCALAPPDATA\Microsoft\WinGet\Links\gh.exe" }
$exe = Join-Path $env:LOCALAPPDATA 'Programs\UnifiedMessenger6\UnifiedMessenger6.exe'
$lines = @("started: $(Get-Date -Format 'HH:mm:ss')", "tag: $tag")

New-Item -ItemType Directory -Force -Path $dl | Out-Null
$lines += (& $gh release download $tag --repo AnfalHaider/Unified-Messenger --pattern 'UnifiedMessenger6Setup.exe' --dir $dl --clobber 2>&1)
$setup = Join-Path $dl 'UnifiedMessenger6Setup.exe'
$lines += "setup exists: $(Test-Path $setup)"
if (-not (Test-Path $setup)) { Set-Content -Path $out -Value $lines -Encoding utf8; exit 1 }
$kept = Join-Path $KeepDir 'UnifiedMessenger6Setup.exe'
$lines += "downloaded sha256: $((Get-FileHash $setup -Algorithm SHA256).Hash)"
if (Test-Path $kept) { $lines += "kept copy sha256: $((Get-FileHash $kept -Algorithm SHA256).Hash)" }
if (Test-Path $exe) { $e = Get-Item $exe; $lines += "before: version=$($e.VersionInfo.ProductVersion.Trim()) built=$($e.LastWriteTime)" }
$before = (Get-Process -Name 'UnifiedMessenger6' -ErrorAction SilentlyContinue).Count
$lines += "running before: $before  $(if ($before -eq 0) { '(the app was not running: the quit-race part of an install was NOT exercised)' } else { '(the app was running: the shutdown race was exercised)' })"
$inno = Join-Path $KeepDir 'inno.log'
Remove-Item -LiteralPath $inno -ErrorAction SilentlyContinue
# Not -Wait: PowerShell waits for the whole process tree, and Setup launches the app, so it would block until the owner
# quits. The installer's own log says when it finished.
# ONE string, with the log path quoted the way Inno documents it (/LOG="filename"). As separate ArgumentList elements
# Start-Process does not quote an element, so a path with a space ("D:\Projects\Unified Messenger\...") was cut at
# the space: Inno wrote its log to a file called D:\Projects\Unified, outside the project, and K got no inno.log.
Start-Process -FilePath $setup -ArgumentList "/VERYSILENT /SUPPRESSMSGBOXES /NORESTART /LOG=`"$inno`""
Start-Sleep -Seconds 150
if (Test-Path $exe) { $e = Get-Item $exe; $lines += "after: version=$($e.VersionInfo.ProductVersion.Trim()) built=$($e.LastWriteTime)" }
$lines += "running after: $((Get-Process -Name 'UnifiedMessenger6' -ErrorAction SilentlyContinue).Count) at $(Get-Date -Format 'HH:mm:ss')"
# A silent missing log reads exactly like a blocked installer (lesson v6-a-missing-script-looks-exactly-like-a-blocked-installer): say which.
$lines += $(if (Test-Path -LiteralPath $inno) { "inno.log: present, $((Get-Item -LiteralPath $inno).Length) bytes" } else { 'inno.log: MISSING - the installer ran but its log did not land where asked' })
$projectsDir = Split-Path (Split-Path (Split-Path (Split-Path $KeepDir)))   # K -> dist -> v6 -> the project -> its parent
$stray = Get-ChildItem -LiteralPath $projectsDir -File -ErrorAction SilentlyContinue | Where-Object { $_.LastWriteTime -gt (Get-Date).AddMinutes(-10) }
if ($stray) { $lines += "WARNING: file(s) written outside the project in the last 10 minutes: $(($stray | ForEach-Object { $_.FullName }) -join ', ')" }
Set-Content -Path $out -Value $lines -Encoding utf8
