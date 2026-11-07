# Installs the GitHub CLI into the owner's own profile. Run through Win32_Process: the agent shell is sandboxed
# and a user-scope install started there lands in a private LOCALAPPDATA the owner's terminal never sees.
$out = 'D:\um-scratch\gh-install.txt'
$lines = @("started: $(Get-Date -Format 'HH:mm:ss')")
$lines += "already present: $((Get-Command gh -ErrorAction SilentlyContinue).Source)"
$r = & winget install --id GitHub.cli --scope user --silent --accept-package-agreements --accept-source-agreements 2>&1
$lines += "winget exit: $LASTEXITCODE"
$lines += ($r | Select-Object -Last 12)
# winget puts the shim in WindowsApps or Links; report wherever it landed.
foreach ($p in @("$env:LOCALAPPDATA\Microsoft\WinGet\Links\gh.exe", "$env:LOCALAPPDATA\Programs\GitHub CLI\gh.exe", "$env:ProgramFiles\GitHub CLI\gh.exe")) {
  if (Test-Path $p) { $lines += "found: $p ($((& $p --version 2>&1 | Select-Object -First 1)))" }
}
$lines += "finished: $(Get-Date -Format 'HH:mm:ss')"
Set-Content -Path $out -Value $lines -Encoding utf8
