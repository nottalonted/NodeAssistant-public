from fastapi import FastAPI, UploadFile, File, HTTPException
import tempfile, os
from faster_whisper import WhisperModel


# With that lib its pretty straight forward to use STT model
app = FastAPI(title="STT Service")
# TODO : maybe add such values to environment variables.
model = WhisperModel("small", device="cpu", compute_type="int8")  # we can have "base, small, medium" on this, small works well

@app.post("/stt")
async def stt(file: UploadFile = File(...)):
    if not file.content_type or not file.content_type.startswith("audio/"):
        raise HTTPException(status_code=400, detail="File must be an audio type")

    suffix = os.path.splitext(file.filename or "")[1] or ".wav"

    with tempfile.NamedTemporaryFile(delete=False, suffix=suffix) as tmp:
        tmp_path = tmp.name
        tmp.write(await file.read())

    try:
        segments, info = model.transcribe(tmp_path)
        text = " ".join(seg.text.strip() for seg in segments).strip()
        return {"text": text, "language": info.language, "language_probability": info.language_probability}
    finally:
        try:
            os.remove(tmp_path)
        except OSError:
            pass