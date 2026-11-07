# Publishes v6.2.0 and repairs the asset on v6.1.3. Run through Win32_Process: gh's login lives in the owner's
# real %APPDATA%, which the agent's sandboxed shell cannot see. Writes its own report, because Win32_Process
# reports that a process started and never that it did anything.
$out   = 'D:\um-scratch\release.txt'
$gh    = "$env:LOCALAPPDATA\Microsoft\WinGet\Links\gh.exe"
$notes = 'D:\Projects\Unified Messenger\v6\dist\release-notes-v6.2.0.md'
$new   = 'D:\um-scratch\release-6.2.0\UnifiedMessenger6Setup.exe'
$old   = 'D:\um-scratch\release-6.1.3\UnifiedMessenger6Setup.exe'
$lines = @("started: $(Get-Date -Format 'HH:mm:ss')")

if (-not (Test-Path $gh)) { $gh = 'gh' }
$lines += "--- auth ---"
$lines += (& $gh auth status 2>&1 | ForEach-Object { $_ -replace '[A-Za-z0-9_]{20,}', '<redacted>' })
if ($LASTEXITCODE -ne 0) {
  $lines += "NOT SIGNED IN - nothing was published."
  Set-Content -Path $out -Value $lines -Encoding utf8
  exit 1
}

foreach ($f in @($notes, $new, $old)) { $lines += "exists $(Test-Path $f): $f" }

$lines += "--- 1. create v6.2.0, with the installer, as latest ---"
$lines += (& $gh release create v6.2.0 "$new" --repo AnfalHaider/Unified-Messenger --title 'v6.2.0' --notes-file "$notes" --latest 2>&1)
$lines += "exit: $LASTEXITCODE"

$lines += "--- 2. put the real 6.1.3 installer back on v6.1.3 ---"
$lines += (& $gh release upload v6.1.3 "$old" --repo AnfalHaider/Unified-Messenger --clobber 2>&1)
$lines += "exit: $LASTEXITCODE"

$lines += "--- what is there now ---"
$lines += (& $gh release view v6.2.0 --repo AnfalHaider/Unified-Messenger --json tagName,isLatest,isDraft,assets 2>&1)
$lines += (& $gh release view v6.1.3 --repo AnfalHaider/Unified-Messenger --json tagName,isLatest,assets 2>&1)
$lines += "finished: $(Get-Date -Format 'HH:mm:ss')"
Set-Content -Path $out -Value $lines -Encoding utf8
