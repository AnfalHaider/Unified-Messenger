# What is installed, and the whole shutdown-and-restart sequence around it: the old copy has to log `quitting`
# and `quit`, a new `startup` has to follow, and every readable account has to log a `read` with a chat count.
# A `quitting` line AFTER the installed files' timestamp means the installer raced the shutdown.
$out = 'D:\um-scratch\verify-621.txt'
$exe = Join-Path $env:LOCALAPPDATA 'Programs\UnifiedMessenger6\UnifiedMessenger6.exe'
$log = Join-Path $env:APPDATA 'unified-messenger-v6\app.log'
$body = @()
if (Test-Path $exe) { $e = Get-Item $exe; $body += "installed: version=$($e.VersionInfo.ProductVersion.Trim()) built=$($e.LastWriteTime)" }
$body += "running: $((Get-Process -Name 'UnifiedMessenger6' -ErrorAction SilentlyContinue).Count) process(es)"
$all = Get-Content $log
$body += '--- the last shutdown and restart, in order ---'
$tail = $all | Select-Object -Last 4000
$body += ($tail | Where-Object { $_ -match '"event":"(quitting|quit|startup|gate|workspace-found)"' } | Select-Object -Last 6)
$body += '--- marks sync ---'
foreach ($name in @('marks-pushed', 'marks-sync-failed')) {
  $hits = $all | Where-Object { $_ -like "*""event"":""$name""*" }
  $body += "$name : $($hits.Count)"
  if ($hits.Count) { $body += ($hits | Select-Object -Last 1) }
}
$body += '--- every read since the restart ---'
$from = ($all | Select-String -Pattern '"event":"startup"' | Select-Object -Last 1).LineNumber
$body += ($all | Select-Object -Skip $from | Where-Object { $_ -like '*"event":"read"*' })
$body += '--- anything that failed since the restart ---'
$body += ($all | Select-Object -Skip $from | Where-Object { $_ -match '"event":"[a-z-]*(failed|error)' } | Select-Object -Last 6)
Set-Content -Path $out -Value $body -Encoding utf8
