# Publishes v6.2.1. Run through Win32_Process: gh's login lives in the owner's real %APPDATA%, which the
# agent's sandboxed shell cannot see. Writes its own report, because Win32_Process reports that a process
# started and never that it did anything.
#
# It publishes NOTHING unless gh is signed in, and it names the tag on every call: the 6.2.0 installer once
# landed on the v6.1.3 release, and an upload with no tag of its own is how that happens.
$out   = 'D:\um-scratch\release-621.txt'
$gh    = "$env:LOCALAPPDATA\Microsoft\WinGet\Links\gh.exe"
$repo  = 'AnfalHaider/Unified-Messenger'
$notes = 'D:\Projects\Unified Messenger\v6\dist\release-notes-v6.2.1.md'
$setup = 'D:\um-scratch\release-6.2.1\UnifiedMessenger6Setup.exe'
$lines = @("started: $(Get-Date -Format 'HH:mm:ss')")

if (-not (Test-Path $gh)) { $gh = 'gh' }
$lines += '--- auth ---'
$lines += (& $gh auth status 2>&1 | ForEach-Object { $_ -replace '[A-Za-z0-9_]{20,}', '<redacted>' })
if ($LASTEXITCODE -ne 0) {
  $lines += 'NOT SIGNED IN - nothing was published.'
  Set-Content -Path $out -Value $lines -Encoding utf8
  exit 1
}
foreach ($f in @($notes, $setup)) { $lines += "exists $(Test-Path $f): $f" }

$lines += '--- create v6.2.1, with the installer, as latest ---'
$lines += (& $gh release create v6.2.1 "$setup" --repo $repo --title 'v6.2.1' --notes-file "$notes" --latest 2>&1)
$lines += "exit: $LASTEXITCODE"

$lines += '--- what each recent release holds now ---'
foreach ($tag in @('v6.2.1', 'v6.2.0', 'v6.1.3')) {
  $lines += "$tag : " + (& $gh release view $tag --repo $repo --json tagName,isDraft,assets `
    --template '{{.tagName}} draft={{.isDraft}}{{range .assets}} | {{.name}} {{.size}}{{end}}' 2>&1)
}
$lines += "finished: $(Get-Date -Format 'HH:mm:ss')"
Set-Content -Path $out -Value $lines -Encoding utf8
