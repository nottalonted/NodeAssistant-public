# 🔊 TTS - Text To Speech

## Endpoint

POST http://localhost:8001/tts

## Description

Envoie du texte et retourne un fichier audio WAV généré par Piper.

## Test (PowerShell - Windows)

```powershell
curl.exe -X POST "http://localhost:8001/tts" `
  -H "Content-Type: application/json" `
  -d '{"text":"Salut Monsieur Martins. Ceci est un test de synthèse vocale."}' `
  --output out.wav
```

## Paramètres Optionnels

```json
{
  "text": "Bonjour",
  "length_scale": 1.0,
  "noise_scale": 0.667,
  "noise_w": 0.8
}
```

- `length_scale` > 1.0 → plus lent
- `length_scale` < 1.0 → plus rapide
- `noise_scale` → variation vocale
- `noise_w` → expressivité

## Swagger

http://localhost:8001/docs
