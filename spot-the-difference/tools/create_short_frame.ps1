param(
    [Parameter(Mandatory = $true)]
    [string] $TopImage,

    [Parameter(Mandatory = $true)]
    [string] $BottomImage,

    [Parameter(Mandatory = $true)]
    [string] $OutputPath,

    [string] $Title = ([string]::Concat([char[]](0x307E, 0x3061, 0x304C, 0x3044, 0x306F, 0x0033, 0x3064, 0x0021))),
    [string] $TopLabel = "",
    [string] $BottomLabel = "",
    [string] $Footer = ([string]::Concat([char[]](0x308F, 0x304B, 0x3063, 0x305F, 0x3089, 0x30B3, 0x30E1, 0x30F3, 0x30C8, 0x3057, 0x3066, 0x306D, 0x0021)))
)

Add-Type -AssemblyName System.Drawing

function New-Font {
    param(
        [float] $Size,
        [System.Drawing.FontStyle] $Style = [System.Drawing.FontStyle]::Regular
    )

    $families = @("Yu Gothic", "Meiryo", "MS Gothic", "Arial")
    foreach ($family in $families) {
        try {
            return [System.Drawing.Font]::new($family, $Size, $Style, [System.Drawing.GraphicsUnit]::Pixel)
        } catch {
        }
    }

    return [System.Drawing.Font]::new([System.Drawing.FontFamily]::GenericSansSerif, $Size, $Style, [System.Drawing.GraphicsUnit]::Pixel)
}

function Draw-CenteredText {
    param(
        [System.Drawing.Graphics] $Graphics,
        [string] $Text,
        [System.Drawing.Font] $Font,
        [System.Drawing.Brush] $Brush,
        [float] $CenterX,
        [float] $Y
    )

    $size = $Graphics.MeasureString($Text, $Font)
    $Graphics.DrawString($Text, $Font, $Brush, $CenterX - ($size.Width / 2), $Y)
}

function Draw-RoundedRectangle {
    param(
        [System.Drawing.Graphics] $Graphics,
        [System.Drawing.Pen] $Pen,
        [System.Drawing.Rectangle] $Rect,
        [int] $Radius
    )

    $diameter = $Radius * 2
    $path = [System.Drawing.Drawing2D.GraphicsPath]::new()
    $path.AddArc($Rect.X, $Rect.Y, $diameter, $diameter, 180, 90)
    $path.AddArc($Rect.Right - $diameter, $Rect.Y, $diameter, $diameter, 270, 90)
    $path.AddArc($Rect.Right - $diameter, $Rect.Bottom - $diameter, $diameter, $diameter, 0, 90)
    $path.AddArc($Rect.X, $Rect.Bottom - $diameter, $diameter, $diameter, 90, 90)
    $path.CloseFigure()
    $Graphics.DrawPath($Pen, $path)
    $path.Dispose()
}

$canvasWidth = 1080
$canvasHeight = 1920
$imageWidth = 900
$imageHeight = 675
$imageX = 55
$topY = 245
$bottomY = 975

$outDir = Split-Path -Parent $OutputPath
if ($outDir -and -not (Test-Path -LiteralPath $outDir)) {
    New-Item -ItemType Directory -Force -Path $outDir | Out-Null
}

$bitmap = [System.Drawing.Bitmap]::new($canvasWidth, $canvasHeight)
$graphics = [System.Drawing.Graphics]::FromImage($bitmap)
$graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality

$background = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(255, 255, 248, 232))
$ink = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(255, 45, 51, 61))
$muted = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(255, 88, 92, 101))
$accent = [System.Drawing.Pen]::new([System.Drawing.Color]::FromArgb(255, 255, 174, 65), 8)
$framePen = [System.Drawing.Pen]::new([System.Drawing.Color]::FromArgb(255, 245, 190, 86), 6)

$titleFont = New-Font 70 ([System.Drawing.FontStyle]::Bold)
$labelFont = New-Font 32 ([System.Drawing.FontStyle]::Bold)
$footerFont = New-Font 38 ([System.Drawing.FontStyle]::Bold)

$top = [System.Drawing.Image]::FromFile((Resolve-Path -LiteralPath $TopImage))
$bottom = [System.Drawing.Image]::FromFile((Resolve-Path -LiteralPath $BottomImage))

try {
    $graphics.FillRectangle($background, 0, 0, $canvasWidth, $canvasHeight)
    Draw-CenteredText $graphics $Title $titleFont $ink ($canvasWidth / 2) 48
    $graphics.DrawLine($accent, 220, 142, 860, 142)

    if (-not [string]::IsNullOrWhiteSpace($TopLabel)) {
        Draw-CenteredText $graphics $TopLabel $labelFont $muted ($canvasWidth / 2) 184
    }
    $graphics.DrawImage($top, $imageX, $topY, $imageWidth, $imageHeight)
    Draw-RoundedRectangle $graphics $framePen ([System.Drawing.Rectangle]::new($imageX, $topY, $imageWidth, $imageHeight)) 14

    if (-not [string]::IsNullOrWhiteSpace($BottomLabel)) {
        Draw-CenteredText $graphics $BottomLabel $labelFont $muted ($canvasWidth / 2) 934
    }
    $graphics.DrawImage($bottom, $imageX, $bottomY, $imageWidth, $imageHeight)
    Draw-RoundedRectangle $graphics $framePen ([System.Drawing.Rectangle]::new($imageX, $bottomY, $imageWidth, $imageHeight)) 14

    if (-not [string]::IsNullOrWhiteSpace($Footer)) {
        Draw-CenteredText $graphics $Footer $footerFont $ink ($canvasWidth / 2) 1688
    }

    $bitmap.Save($OutputPath, [System.Drawing.Imaging.ImageFormat]::Png)
} finally {
    $top.Dispose()
    $bottom.Dispose()
    $titleFont.Dispose()
    $labelFont.Dispose()
    $footerFont.Dispose()
    $accent.Dispose()
    $framePen.Dispose()
    $background.Dispose()
    $ink.Dispose()
    $muted.Dispose()
    $graphics.Dispose()
    $bitmap.Dispose()
}
