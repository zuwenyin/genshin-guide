$ErrorActionPreference = 'SilentlyContinue'
$base = "https://wiki-dev-patch-oss.oss-cn-hangzhou.aliyuncs.com/res/ys/map-7.2/tiles-G"
$dest = Join-Path (Split-Path -Parent $MyInvocation.MyCommand.Path) "..\assets\map-tiles"
$ranges = @{
  4 = @(@(0,0), @(0,0))
  5 = @(@(-20,-12), @(10,8))
  6 = @(@(-32,-18), @(12,6))
  7 = @(@(-64,-36), @(24,12))
  8 = @(@(-120,-70), @(40,20))
}
$chunkSize = 400
foreach ($z in 4,5,6,7,8) {
  $r = $ranges[$z]
  $x1 = $r[0][0]; $y1 = $r[0][1]; $x2 = $r[1][0]; $y2 = $r[1][1]
  $d = "$dest\$z"
  New-Item -ItemType Directory -Force -Path $d | Out-Null
  $tiles = New-Object System.Collections.Generic.List[string]
  for ($x = $x1; $x -le $x2; $x++) { for ($y = $y1; $y -le $y2; $y++) { $tiles += "$x`_$y" } }
  Write-Host "z$z : $($tiles.Count) tiles"
  $chunks = New-Object System.Collections.Generic.List[object]
  for ($i = 0; $i -lt $tiles.Count; $i += $chunkSize) {
    $chunks.Add(@($tiles[$i..([Math]::Min($i + $chunkSize - 1, $tiles.Count - 1))], $d))
  }
  $jobs = @()
  foreach ($c in $chunks) {
    $jobs += Start-Job -ScriptBlock {
      param($tiles, $d, $z, $base)
      foreach ($t in $tiles) {
        $f = "$d\tile-$t.png"
        if (Test-Path $f) { continue }
        try { Invoke-WebRequest -Uri "$base/$z/tile-$t.png" -OutFile $f -UseBasicParsing -TimeoutSec 25 } catch {}
      }
    } -ArgumentList @($c[0], $c[1], $z, $base)
  }
  foreach ($j in $jobs) { Wait-Job $j | Out-Null; Remove-Job $j -Force }
  $count = (Get-ChildItem $d -Filter *.png).Count
  Write-Host "z$z done: $count files"
}
Write-Host "ALL DONE"
