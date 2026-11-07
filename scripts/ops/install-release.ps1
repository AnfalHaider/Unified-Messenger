# Installs the file that was uploaded to the release, not the one in dist, so what is proved is what a customer
# gets. Run through Win32_Process: the agent's shell is sandboxed, and an install started there lands where the
# Start Menu shortcut never looks.
#
# Win32_Process reports that a process started, never that it did anything - a missing script looks identical to
# a successful run. So this writes its own report, and a missing report means it did not run.
$out   = 'D:\um-scratch\install-release.txt'
$setup = 'D:\um-scratch\release-6.2.1\UnifiedMessenger6Setup.exe'
$exe   = Join-Path $env:LOCALAPPDATA 'Programs\UnifiedMessenger6\UnifiedMessenger6.exe'
$lines = @("started: $(Get-Date -Format 'HH:mm:ss')", "setup exists: $(Test-Path $setup)")
if (Test-Path $setup) { $lines += "setup sha256: $((Get-FileHash $setup -Algorithm SHA256).Hash)" }
if (Test-Path $exe) { $e = Get-Item $exe; $lines += "before: version=$($e.VersionInfo.ProductVersion.Trim()) built=$($e.LastWriteTime)" }
$lines += "running before: $((Get-Process -Name 'UnifiedMessenger6' -ErrorAction SilentlyContinue).Count)"
# Not -Wait: PowerShell waits for the whole process tree, and Setup launches the app, so it would block until
# the owner quits. The installer's own log says when it finished.
Start-Process -FilePath $setup -ArgumentList '/VERYSILENT','/SUPPRESSMSGBOXES','/NORESTART','/LOG=D:\um-scratch\inno-621.log'
Start-Sleep -Seconds 150
if (Test-Path $exe) { $e = Get-Item $exe; $lines += "after: version=$($e.VersionInfo.ProductVersion.Trim()) built=$($e.LastWriteTime)" }
$lines += "running after: $((Get-Process -Name 'UnifiedMessenger6' -ErrorAction SilentlyContinue).Count) at $(Get-Date -Format 'HH:mm:ss')"
Set-Content -Path $out -Value $lines -Encoding utf8
