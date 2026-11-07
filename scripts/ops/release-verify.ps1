# Checklist G2, verify half: what is installed and the whole shutdown-and-restart sequence in the owner's real app.log.
# READ-ONLY on the owner's data folder. Run through Win32_Process (the agent shell's %APPDATA% is a private copy).
#   powershell -NoProfile -ExecutionPolicy Bypass -File release-verify.ps1 -Version 6.3.0
# Writes its own report, <K>\verify.txt: counts and event names only, never a scraped payload. The old copy must have
# logged `quitting` and `quit`, a new `startup` must follow, and each readable account must log `read` with a chat
# count (WhatsApp needs 60-120 s after launch). A `quitting` line AFTER the installed files' timestamp is the
# installer racing the shutdown.
param(
  [Parameter(Mandatory)][ValidatePattern('^\d+\.\d+\.\d+$')][string]$Version,
  [string]$KeepDir
)
if (-not $KeepDir) {
  $common  = (git -C $PSScriptRoot rev-parse --path-format=absolute --git-common-dir) | Select-Object -First 1
  $KeepDir = Join-Path (Split-Path $common -Parent) "v6\dist\release-$Version"
}
$out = Join-Path $KeepDir 'verify.txt'
$exe = Join-Path $env:LOCALAPPDATA 'Programs\UnifiedMessenger6\UnifiedMessenger6.exe'
$log = Join-Path $env:APPDATA 'unified-messenger-v6\app.log'
$body = @("expected version: $Version")
if (Test-Path $exe) {
  $e = Get-Item $exe; $v = $e.VersionInfo.ProductVersion.Trim()
  $body += "installed: version=$v built=$($e.LastWriteTime)  $(if ($v -like "$Version*") { 'MATCHES' } else { 'DOES NOT MATCH' })"
}
$body += "running: $((Get-Process -Name 'UnifiedMessenger6' -ErrorAction SilentlyContinue).Count) process(es)"
if (-not (Test-Path $log)) { $body += "no app.log at $log"; Set-Content -Path $out -Value $body -Encoding utf8; exit 1 }
$all = Get-Content $log
$body += '--- the last shutdown and restart, in order ---'
$body += ($all | Select-Object -Last 4000 | Where-Object { $_ -match '"event":"(quitting|quit|startup|gate|workspace-found)"' } | Select-Object -Last 6)
$body += '--- marks sync ---'
foreach ($name in @('marks-pushed', 'marks-sync-failed')) {
  $hits = $all | Where-Object { $_ -like "*""event"":""$name""*" }
  $body += "$name : $($hits.Count)"
}
$from = ($all | Select-String -Pattern '"event":"startup"' | Select-Object -Last 1).LineNumber
$since = $all | Select-Object -Skip $from
# Capped: a long session logs hundreds of reads and failures, and a report nobody can read proves nothing.
$reads = @($since | Where-Object { $_ -like '*"event":"read"*' })
$body += "--- reads since the last startup: $($reads.Count) (the last 12) ---"
$body += ($reads | Select-Object -Last 12)
$fails = @($since | Where-Object { $_ -match '"event":"[a-z-]*(failed|error)' })
$body += "--- failures since the last startup: $($fails.Count) in total, by event (the last 3 lines) ---"
$body += ($fails | ForEach-Object { if ($_ -match '"event":"([a-z-]+)"') { $Matches[1] } } | Group-Object | ForEach-Object { "$($_.Name) : $($_.Count)" })
$body += ($fails | Select-Object -Last 3)
$last = $all | Where-Object { $_ -match '"event":"(startup|quit)"' } | Select-Object -Last 1
$body += "--- last startup/quit event: $(if ($last -match '"event":"(\w+)"') { $Matches[1] }) $(if ($last -match '"event":"quit"') { '(the app is NOT running; start it to see fresh reads)' }) ---"
Set-Content -Path $out -Value $body -Encoding utf8
