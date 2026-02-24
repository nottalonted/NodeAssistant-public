curl.exe -X POST "http://localhost:3000/api/voice" `
  -F "audio=@services\stt\data\quefaistu.wav;type=audio/wav" `
  --output response-quefaistu.wav