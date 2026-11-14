Add-Type -AssemblyName System.Drawing
$file = 'C:\Users\Aviral Shukla\.gemini\antigravity-ide\brain\f155928c-daf0-4b86-a28d-d6ec850e8078\.user_uploaded\media_1792736966525.png'
$bmp = New-Object System.Drawing.Bitmap($file)
$dict = @{}

for ($x = 0; $x -lt $bmp.Width; $x += 2) {
    for ($y = 0; $y -lt $bmp.Height; $y += 2) {
        $pixel = $bmp.GetPixel($x, $y)
        if ($pixel.B -gt 120 -and $pixel.B -gt ($pixel.R + 40)) {
            $hex = '#{0:X2}{1:X2}{2:X2}' -f $pixel.R, $pixel.G, $pixel.B
            $dict[$hex] = [int]$dict[$hex] + 1
        }
    }
}
$bmp.Dispose()
$dict.GetEnumerator() | Sort-Object Value -Descending | Select-Object -First 10 | Format-Table -AutoSize
