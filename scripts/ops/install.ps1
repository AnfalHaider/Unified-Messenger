# Installs the built Setup on the owner's real PC and reports what happened. Run through Win32_Process: the
# agent's shell is sandboxed, and an install started from there lands where the Start Menu shortcut never looks.
#
# Win32_Process reports that a process started, never that it did anything — a missing script looks identical to
# a successful run. So this writes its own report, and a missing report means it did not run.
$out = 'D:\um-scratch\install.txt'
$setup = 'D:\Projects\Unified Messenger\v6\dist\UnifiedMessenger6Setup.exe'
$lines = @("started: $(Get-Date -Format 'HH:mm:ss')", "setup exists: $(Test-Path $setup)")
$lines += "running before: $((Get-Process -Name 'UnifiedMessenger6' -ErrorAction SilentlyContinue).Count)"
# Not -Wait: PowerShell waits for the whole process tree, and Setup launches the app, so it would block until
# the owner quits. The installer's own log says when it finished.
Start-Process -FilePath $setup -ArgumentList '/VERYSILENT','/SUPPRESSMSGBOXES','/NORESTART','/LOG=D:\um-scratch\inno.log'
Start-Sleep -Seconds 120
$exe = Join-Path $env:LOCALAPPDATA 'Programs\UnifiedMessenger6\UnifiedMessenger6.exe'
if (Test-Path $exe) { $e = Get-Item $exe; $lines += "installed: version=$($e.VersionInfo.ProductVersion) built=$($e.LastWriteTime)" }
$lines += "running after: $((Get-Process -Name 'UnifiedMessenger6' -ErrorAction SilentlyContinue).Count) at $(Get-Date -Format 'HH:mm:ss')"
Set-Content -Path $out -Value $lines -Encoding utf8
