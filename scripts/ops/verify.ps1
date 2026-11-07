# What is installed, and what the app has logged since it started.
$out = 'D:\um-scratch\verify.txt'
$exe = Join-Path $env:LOCALAPPDATA 'Programs\UnifiedMessenger6\UnifiedMessenger6.exe'
$log = Join-Path $env:APPDATA 'unified-messenger-v6\app.log'
$body = @()
if (Test-Path $exe) { $e = Get-Item $exe; $body += "installed: version=$($e.VersionInfo.ProductVersion) built=$($e.LastWriteTime)" }
$body += "running: $((Get-Process -Name 'UnifiedMessenger6' -ErrorAction SilentlyContinue).Count) process(es)"
$all = Get-Content $log
foreach ($name in @('startup', 'gate', 'workspace-found', 'marks-pushed', 'marks-sync-failed')) {
  $hits = $all | Where-Object { $_ -like "*""event"":""$name""*" }
  $body += "--- $name : $($hits.Count) ---"
  $body += $hits | Select-Object -Last 1
}
$body += '--- last 6 reads ---'
$body += ($all | Where-Object { $_ -like '*"event":"read"*' } | Select-Object -Last 6)
Set-Content -Path $out -Value $body -Encoding utf8
