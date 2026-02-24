from fastapi import FastAPI, Body, HTTPException
from fastapi.responses import FileResponse
from pathlib import Path
import tempfile
import subprocess
import sys
import os

app = FastAPI(title="TTS Service (Piper)")

BASE_DIR = Path(__file__).resolve().parent
MODEL_PATH = str(BASE_DIR / "model" / "model.onnx")

@app.post("/tts")
def tts(payload: dict = Body(...)):
    text = (payload.get("text") or "").strip()
    if not text:
        raise HTTPException(status_code=400, detail="Missing 'text'")

    tmp = tempfile.NamedTemporaryFile(delete=False, suffix=".wav")
    tmp_path = tmp.name
    tmp.close()

    # TODO : we using piper command, should find a better way
    cmd = [sys.executable, "-m", "piper", "-m", MODEL_PATH, "-f", tmp_path]

    try:
        r = subprocess.run(
            cmd,
            input=text.encode("utf-8"),
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            check=True,
        )
    except subprocess.CalledProcessError as e:
        stderr = (e.stderr or b"").decode("utf-8", errors="ignore")
        stdout = (e.stdout or b"").decode("utf-8", errors="ignore")

        # printing everything
        print("==ERROR-PIPER==")
        print("CMD : ", " ".join(cmd))
        print("STDOUT : ", stdout)
        print("STDERR : ", stderr)

        try:
            os.remove(tmp_path)
        except OSError:
            pass
        msg = (stderr or stdout or "Unknown Piper error")
        raise HTTPException(status_code=500, detail=f"Piper failed:\n{msg[:4000]}")
    except Exception as e:
        print("ERROR : ", repr(e))
        try:
            os.remove(tmp_path)
        except OSError:
            pass
        raise HTTPException(status_code=500, detail=f"Unexpected error: {repr(e)}")

    return FileResponse(tmp_path, media_type="audio/wav", filename="tts.wav")