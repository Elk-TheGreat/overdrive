# Draws the icon and compiles OVERDRIVE.exe with the C# compiler that ships with Windows.
$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot
Add-Type -AssemblyName System.Drawing
function New-IconPng([int]$n) {
  $b = New-Object Drawing.Bitmap $n, $n; $g = [Drawing.Graphics]::FromImage($b); $g.SmoothingMode = 'AntiAlias'; $s = $n / 256.0; $g.ScaleTransform($s, $s)
  $bg = New-Object Drawing.Drawing2D.LinearGradientBrush ([Drawing.Point]::new(0,0)), ([Drawing.Point]::new(0,256)), ([Drawing.Color]::FromArgb(255,44,14,74)), ([Drawing.Color]::FromArgb(255,6,5,16)); $g.FillRectangle($bg, 0, 0, 256, 256)
  foreach ($w in 34, 22, 12) { $g.DrawEllipse((New-Object Drawing.Pen ([Drawing.Color]::FromArgb(45,255,47,154)), $w), 58, 30, 140, 140) }
  $g.FillEllipse([Drawing.Brushes]::Black, 58, 30, 140, 140); $g.DrawEllipse((New-Object Drawing.Pen ([Drawing.Color]::White), 7), 58, 30, 140, 140)
  $g.DrawLine((New-Object Drawing.Pen ([Drawing.Color]::FromArgb(255,47,228,255)), 11), 116, 150, 12, 250); $g.DrawLine((New-Object Drawing.Pen ([Drawing.Color]::FromArgb(255,47,228,255)), 11), 140, 150, 244, 250)
  $ship = [Drawing.PointF[]]@([Drawing.PointF]::new(128,112),[Drawing.PointF]::new(188,222),[Drawing.PointF]::new(128,196),[Drawing.PointF]::new(68,222))
  $g.FillPolygon((New-Object Drawing.SolidBrush ([Drawing.Color]::FromArgb(255,255,47,154))), $ship); $g.FillPolygon([Drawing.Brushes]::White, [Drawing.PointF[]]@([Drawing.PointF]::new(128,112),[Drawing.PointF]::new(148,186),[Drawing.PointF]::new(128,178),[Drawing.PointF]::new(108,186)))
  $g.Dispose(); $m = New-Object IO.MemoryStream; $b.Save($m, 'Png'); $b.Dispose(); , $m.ToArray()
}
$sizes = 256, 64, 48, 32, 16; $pngs = $sizes | ForEach-Object { , (New-IconPng $_) }
[IO.File]::WriteAllBytes("$root\game\icon.png", $pngs[0])
$o = New-Object IO.MemoryStream; $w = New-Object IO.BinaryWriter $o; $w.Write([uint16]0); $w.Write([uint16]1); $w.Write([uint16]$sizes.Count); $off = 6 + 16 * $sizes.Count
for ($i = 0; $i -lt $sizes.Count; $i++) { $d = [byte]($sizes[$i] % 256); $w.Write($d); $w.Write($d); $w.Write([uint16]0); $w.Write([uint16]1); $w.Write([uint16]32); $w.Write([uint32]$pngs[$i].Length); $w.Write([uint32]$off); $off += $pngs[$i].Length }
foreach ($p in $pngs) { $w.Write($p) }; $w.Flush(); [IO.File]::WriteAllBytes("$PSScriptRoot\icon.ico", $o.ToArray())
& "$env:WINDIR\Microsoft.NET\Framework64\v4.0.30319\csc.exe" /nologo /target:winexe /optimize+ /platform:anycpu "/out:$root\OVERDRIVE.exe" "/win32icon:$PSScriptRoot\icon.ico" /r:System.Windows.Forms.dll "$PSScriptRoot\Launcher.cs"
if ($LASTEXITCODE) { throw 'compile failed' }; Write-Output 'OVERDRIVE.exe built'
