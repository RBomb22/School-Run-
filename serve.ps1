param(
  [int]$Port = 8765
)

$Root = Join-Path $PSScriptRoot 'www'
$Listener = New-Object System.Net.HttpListener
$Listener.Prefixes.Add("http://localhost:$Port/")
$Listener.Start()
Write-Host "School Run! is running at http://localhost:$Port/ (Press Ctrl+C to stop)"

$MimeTypes = @{
  '.html' = 'text/html; charset=utf-8'
  '.css'  = 'text/css; charset=utf-8'
  '.js'   = 'application/javascript; charset=utf-8'
  '.json' = 'application/json; charset=utf-8'
  '.svg'  = 'image/svg+xml'
  '.png'  = 'image/png'
  '.jpg'  = 'image/jpeg'
  '.ico'  = 'image/x-icon'
  '.mp3'  = 'audio/mpeg'
  '.glb'  = 'model/gltf-binary'
  '.gltf' = 'model/gltf+json'
}

try {
  while ($Listener.IsListening) {
    $Context = $Listener.GetContext()
    try {
      $ReqPath = [System.Uri]::UnescapeDataString($Context.Request.Url.AbsolutePath)
      if ($ReqPath -eq '/') { $ReqPath = '/index.html' }
      $SafeRel = $ReqPath.TrimStart('/').Replace('/', [System.IO.Path]::DirectorySeparatorChar)
      $FullPath = Join-Path $Root $SafeRel

      if ((Test-Path -LiteralPath $FullPath -PathType Leaf) -and ([System.IO.Path]::GetFullPath($FullPath).StartsWith([System.IO.Path]::GetFullPath($Root)))) {
        $Ext = [System.IO.Path]::GetExtension($FullPath).ToLowerInvariant()
        $ContentType = if ($MimeTypes.ContainsKey($Ext)) { $MimeTypes[$Ext] } else { 'application/octet-stream' }
        $Bytes = [System.IO.File]::ReadAllBytes($FullPath)
        $TotalLen = $Bytes.Length
        $Context.Response.ContentType = $ContentType
        $Context.Response.Headers.Add('Accept-Ranges', 'bytes')

        $RangeHeader = $Context.Request.Headers['Range']
        if ($RangeHeader -and $RangeHeader -match '^bytes=(\d*)-(\d*)$') {
          $Start = if ($Matches[1] -ne '') { [int]$Matches[1] } else { 0 }
          $End = if ($Matches[2] -ne '') { [int]$Matches[2] } else { $TotalLen - 1 }
          if ($End -ge $TotalLen) { $End = $TotalLen - 1 }
          if ($Start -lt 0 -or $Start -gt $End) {
            $Context.Response.StatusCode = 416
            $Context.Response.Headers.Add('Content-Range', "bytes */$TotalLen")
          } else {
            $ChunkLen = $End - $Start + 1
            $Context.Response.StatusCode = 206
            $Context.Response.Headers.Add('Content-Range', "bytes $Start-$End/$TotalLen")
            $Context.Response.ContentLength64 = $ChunkLen
            if ($Context.Request.HttpMethod -ne 'HEAD') {
              $Context.Response.OutputStream.Write($Bytes, $Start, $ChunkLen)
            }
          }
        } else {
          $Context.Response.StatusCode = 200
          $Context.Response.ContentLength64 = $TotalLen
          if ($Context.Request.HttpMethod -ne 'HEAD') {
            $Context.Response.OutputStream.Write($Bytes, 0, $TotalLen)
          }
        }
      } else {
        $Context.Response.StatusCode = 404
        $Msg = [System.Text.Encoding]::UTF8.GetBytes('Not Found')
        $Context.Response.OutputStream.Write($Msg, 0, $Msg.Length)
      }
    } catch {
      # Ignore client disconnects/aborts (e.g. browser media range probing)
    } finally {
      try { $Context.Response.OutputStream.Close() } catch {}
    }
  }
} finally {
  $Listener.Stop()
}
