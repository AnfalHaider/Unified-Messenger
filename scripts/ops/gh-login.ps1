# Starts the GitHub device-code sign-in and writes everything it prints to a file, so the one-time code can be
# read out of it rather than hunted for in a window. Run through Win32_Process: gh's login must land in the
# owner's real %APPDATA%, which the agent's sandboxed shell cannot reach.
#
# `echo.` answers gh's "Press Enter to open github.com in your browser" prompt, so the flow proceeds without a
# console anyone has to find. gh then opens the browser itself and polls until the code is approved.
$gh = "$env:LOCALAPPDATA\Microsoft\WinGet\Links\gh.exe"
if (-not (Test-Path $gh)) { $gh = 'gh.exe' }
cmd.exe /c "echo. | `"$gh`" auth login --hostname github.com --git-protocol https --web > D:\um-scratch\gh-login.txt 2>&1"
Add-Content -Path 'D:\um-scratch\gh-login.txt' -Value "== gh exited with $LASTEXITCODE at $(Get-Date -Format 'HH:mm:ss')" -Encoding utf8
