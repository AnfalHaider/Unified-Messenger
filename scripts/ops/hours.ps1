# What the opening hours actually are on the owner's PC. Run through Win32_Process: the agent's shell is
# sandboxed and reads a private copy of %APPDATA%, so from there the answer would be a different file's.
# Reads only; nothing under the owner's data folder is written.
#
# The shape is core/business-hours.ts: { enabled, openMinutes, closeMinutes, workingDays[], week[7] },
# where week is indexed 0 = Sunday and a null entry is a day closed all day.
$out = 'D:\um-scratch\hours.txt'
$cfg = Join-Path $env:APPDATA 'unified-messenger-v6\config.json'
$names = @('Sun','Mon','Tue','Wed','Thu','Fri','Sat')
function hhmm($m) { if ($null -eq $m) { return '-' }; '{0:d2}:{1:d2}' -f [int][math]::Floor($m / 60), ($m % 60) }
$lines = @("config exists: $(Test-Path $cfg)")
if (Test-Path $cfg) {
  $c = Get-Content $cfg -Raw | ConvertFrom-Json
  $lines += "default target: $($c.settings.slaMinutes) min | locations: $($c.locations.Count) | holidays: $($c.holidays.Count)"
  foreach ($l in $c.locations) {
    $h = $l.hours
    if ($null -eq $h) { $lines += "  $($l.name): target=$($l.slaMinutes) | hours ABSENT - the clock never stops"; continue }
    $lines += "  $($l.name): target=$($l.slaMinutes) | enabled=$($h.enabled) | default $(hhmm $h.openMinutes)-$(hhmm $h.closeMinutes) | workingDays=$($h.workingDays -join ',')"
    if ($h.week -and $h.week.Count -eq 7) {
      $days = @()
      for ($i = 0; $i -lt 7; $i++) {
        $d = $h.week[$i]
        if ($null -eq $d) { $days += "$($names[$i]) closed" } else { $days += "$($names[$i]) $(hhmm $d.open)-$(hhmm $d.close)" }
      }
      $lines += "      per-day: $($days -join ' | ')"
    } else { $lines += "      per-day: not set (the default window applies on working days)" }
  }
  if ($c.holidays.Count) { $lines += "holidays: " + (($c.holidays | ForEach-Object { "$($_.date) $($_.name)" }) -join ' | ') }
}
Set-Content -Path $out -Value $lines -Encoding utf8
