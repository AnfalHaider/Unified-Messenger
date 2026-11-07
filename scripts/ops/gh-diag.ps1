$out = 'D:\um-scratch\gh-diag.txt'
$gh  = "$env:LOCALAPPDATA\Microsoft\WinGet\Links\gh.exe"
if (-not (Test-Path $gh)) { $gh = 'gh' }
$lines = @("whoami: $(whoami)")
$lines += "APPDATA:      $env:APPDATA"
$lines += "LOCALAPPDATA: $env:LOCALAPPDATA"
$lines += "USERPROFILE:  $env:USERPROFILE"
$lines += "GH_CONFIG_DIR: '$env:GH_CONFIG_DIR'"
$lines += "GH_TOKEN set: $([bool]$env:GH_TOKEN)"
$cfg = Join-Path $env:APPDATA 'GitHub CLI'
$lines += "config dir exists: $(Test-Path $cfg) -> $cfg"
if (Test-Path $cfg) { $lines += "files: " + ((Get-ChildItem $cfg | ForEach-Object { "$($_.Name) $($_.Length)b $($_.LastWriteTime)" }) -join ' | ') }
$hosts = Join-Path $cfg 'hosts.yml'
if (Test-Path $hosts) { $lines += "hosts.yml keys: " + (((Get-Content $hosts) -replace '(?<=:\s).*(gh[oipsu]_\S+).*', '<redacted>') -join ' / ') }
$lines += "--- gh auth status ---"
$lines += (& $gh auth status 2>&1 | ForEach-Object { $_ -replace '[A-Za-z0-9_]{20,}', '<redacted>' })
$lines += "exit: $LASTEXITCODE"
$lines += "--- credential manager entries naming gh ---"
$lines += (cmdkey /list | Select-String -Pattern 'gh:|github' | ForEach-Object { $_.ToString().Trim() })
Set-Content -Path $out -Value $lines -Encoding utf8
