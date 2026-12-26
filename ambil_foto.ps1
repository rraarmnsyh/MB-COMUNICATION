$ProgressPreference='SilentlyContinue'
$dir=Join-Path $PSScriptRoot 'assets\foto'
New-Item -ItemType Directory -Force $dir | Out-Null
$p=[ordered]@{
  ceo='portrait of confident Indonesian PR consultant, navy blazer, teal blue studio backdrop'
  tim='Indonesian PR agency team discussing around a table, bright office'
  rapat='two Indonesian professionals reviewing a laptop'
  media='Indonesian press conference with journalists and microphones'
  influencer='Indonesian content creator filming with smartphone and ring light'
  seo='Indonesian analyst viewing website analytics on monitor'
  konten='creative team planning content on a wall of sticky notes'
  event='elegant product launch event with stage lights and audience'
}
$i=11
foreach($k in $p.Keys){
  $f=Join-Path $dir "$k.jpg"
  if(-not(Test-Path $f)){
    $u="https://image.pollinations.ai/prompt/"+[uri]::EscapeDataString("professional photo, "+$p[$k])+"?width=640&height=768&seed=$i"
    try{Invoke-WebRequest $u -OutFile $f -UseBasicParsing; Write-Host "OK $k"}catch{Write-Host "GAGAL $k : $($_.Exception.Message)"}
    Start-Sleep 50
  }
  $i++
}
