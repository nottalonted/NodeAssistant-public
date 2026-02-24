# 🎙 STT - Speech To Text

## Endpoint

POST http://localhost:8000/stt

## Description

Envoie un fichier audio et retourne le texte transcrit.

## Test (PowerShell - Windows)

```powershell
curl.exe -X POST "http://localhost:8000/stt" `
  -F "file=@services\stt\data\salut.wav;type=audio/wav"
```

## Réponse Exemple

```json
{
  "text": "Salut Jervis",
  "language": "fr",
  "language_probability": 0.98
}
```

## Swagger

http://localhost:8000/docs
