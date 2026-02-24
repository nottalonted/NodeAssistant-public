param(
  [string]$Path = "data\salut.wav"
)

curl.exe -X POST "http://localhost:8000/stt" `
  -F "file=@$Path;type=audio/wav"