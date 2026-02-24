curl.exe -X POST "http://localhost:3000/api/voice" `
  -F "audio=@services\stt\data\salut.wav;type=audio/wav" `
  --output repsonse-salut.wav