# Checklist D4: creates the release for ONE tag with the installer attached, as latest, in a single call, so a
# half-built release is never public. Run through Win32_Process; writes its own report, <K>\publish.txt.
#   powershell -NoProfile -ExecutionPolicy Bypass -File release-publish.ps1 -Version 6.3.0
# Needs the owner's typed "release 6.3.0" in the Release Ops chat BEFORE it is run, the tag already pushed (D3), and
# the installer and notes already copied into K (C6). It publishes NOTHING unless gh is signed in, the tag is on
# origin, and both files exist. It names the tag on every call: the 6.2.0 installer once landed on v6.1.3.
param(
  [Parameter(Mandatory)][ValidatePattern('^\d+\.\d+\.\d+$')][string]$Version,
  [string]$KeepDir
)
$repo = 'AnfalHaider/Unified-Messenger'
$tag  = "v$Version"
if (-not $KeepDir) {
  $common  = (git -C $PSScriptRoot rev-parse --path-format=absolute --git-common-dir) | Select-Object -First 1
  $KeepDir = Join-Path (Split-Path $common -Parent) "v6\dist\release-$Version"
}
$out   = Join-Path $KeepDir 'publish.txt'
$setup = Join-Path $KeepDir 'UnifiedMessenger6Setup.exe'
$notes = Join-Path $KeepDir "release-notes-$tag.md"
$gh    = (Get-Command gh -ErrorAction SilentlyContinue).Source
if (-not $gh) { $gh = "$env:LOCALAPPDATA\Microsoft\WinGet\Links\gh.exe" }
function Redact($t) { $t | ForEach-Object { "$_" -replace '[A-Za-z0-9_]{20,}', '<redacted>' } }
function Finish($lines, $code) { Set-Content -Path $out -Value $lines -Encoding utf8; exit $code }

$lines = @("started: $(Get-Date -Format 'HH:mm:ss')", "tag: $tag", '--- auth ---')
$lines += Redact (& $gh auth status 2>&1)
if ($LASTEXITCODE -ne 0) { $lines += 'NOT SIGNED IN - nothing was published.'; Finish $lines 1 }

foreach ($f in @($setup, $notes)) {
  $ok = Test-Path $f; $lines += "exists ${ok}: $f"
  if (-not $ok) { $lines += 'MISSING FILE - nothing was published.'; Finish $lines 1 }
}
$lines += "setup bytes: $((Get-Item $setup).Length)  sha256: $((Get-FileHash $setup -Algorithm SHA256).Hash)"
if (-not (git -C $PSScriptRoot ls-remote --tags origin $tag)) { $lines += "TAG $tag IS NOT ON ORIGIN - nothing was published."; Finish $lines 1 }

$lines += "--- create $tag, with the installer, as latest ---"
$lines += Redact (& $gh release create $tag "$setup" --repo $repo --title $tag --notes-file "$notes" --verify-tag --latest 2>&1)
$lines += "exit: $LASTEXITCODE"
$code = $LASTEXITCODE

$lines += '--- what the tag holds now ---'
$rel = (& $gh release view $tag --repo $repo --json tagName,isDraft,isPrerelease,assets 2>&1) | Out-String | ConvertFrom-Json
foreach ($a in $rel.assets) { $lines += "$($rel.tagName) draft=$($rel.isDraft) prerelease=$($rel.isPrerelease) | $($a.name) $([int64]$a.size) bytes" }
$lines += "finished: $(Get-Date -Format 'HH:mm:ss')"
Finish $lines $code
