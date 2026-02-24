Invoke-RestMethod -Uri "http://localhost:8001/tts" `
  -Method POST `
  -ContentType "application/json" `
  -Body '{"text":"Bonjour monsieur, comment allez-vous aujourdhui ?"}' `
  -OutFile out.wav