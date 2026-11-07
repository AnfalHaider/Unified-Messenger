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
$lines += "running before: $((Get-Process -Name 'UnifiedMessenger6' -ErrorAction SilentlyContinue).Count)"
# Not -Wait: PowerShell waits for the whole process tree, and Setup launches the app, so it would block until the owner
# quits. The installer's own log says when it finished.
Start-Process -FilePath $setup -ArgumentList '/VERYSILENT', '/SUPPRESSMSGBOXES', '/NORESTART', "/LOG=$(Join-Path $KeepDir 'inno.log')"
Start-Sleep -Seconds 150
if (Test-Path $exe) { $e = Get-Item $exe; $lines += "after: version=$($e.VersionInfo.ProductVersion.Trim()) built=$($e.LastWriteTime)" }
$lines += "running after: $((Get-Process -Name 'UnifiedMessenger6' -ErrorAction SilentlyContinue).Count) at $(Get-Date -Format 'HH:mm:ss')"
Set-Content -Path $out -Value $lines -Encoding utf8
