from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import Response
from pydantic import BaseModel, Field
import edge_tts

app = FastAPI(title="Text-to-Speech API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

VOICES = {
    "en-US": {
        "female": "en-US-JennyNeural",
        "male": "en-US-GuyNeural"
    },
    "ta-IN": {
        "female": "ta-IN-PallaviNeural",
        "male": "ta-IN-ValluvarNeural"
    },
    "hi-IN": {
        "female": "hi-IN-SwaraNeural",
        "male": "hi-IN-MadhurNeural"
    },
    "gu-IN": {
        "female": "gu-IN-DhwaniNeural",
        "male": "gu-IN-NiranjanNeural"
    },
    "mr-IN": {
        "female": "mr-IN-AarohiNeural",
        "male": "mr-IN-ManoharNeural"
    },
    "es-ES": {
        "female": "es-ES-ElviraNeural",
        "male": "es-ES-AlvaroNeural"
    },
    "fr-FR": {
        "female": "fr-FR-DeniseNeural",
        "male": "fr-FR-HenriNeural"
    },
    "de-DE": {
        "female": "de-DE-KatjaNeural",
        "male": "de-DE-ConradNeural"
    }
}


class SpeechRequest(BaseModel):
    text: str = Field(min_length=1, max_length=500)
    language: str = "en-US"
    voice: str = "female"


@app.get("/")
def home():
    return {"message": "Text-to-Speech API is running"}


@app.get("/api/health")
def health():
    return {"status": "online"}


@app.post("/api/tts")
async def generate_speech(request: SpeechRequest):

    if not request.text.strip():
        raise HTTPException(
            status_code=400,
            detail="Please enter some text"
        )

    if request.language not in VOICES:
        raise HTTPException(
            status_code=400,
            detail="Unsupported language"
        )

    if request.voice not in VOICES[request.language]:
        raise HTTPException(
            status_code=400,
            detail="Unsupported voice"
        )

    selected_voice = VOICES[request.language][request.voice]

    try:
        communicate = edge_tts.Communicate(
            request.text,
            selected_voice
        )

        audio = bytearray()

        async for chunk in communicate.stream():
            if chunk["type"] == "audio":
                audio.extend(chunk["data"])

        return Response(
            content=bytes(audio),
            media_type="audio/mpeg",
            headers={
                "Content-Disposition":
                "attachment; filename=speech.mp3"
            }
        )

    except Exception:
        raise HTTPException(
            status_code=502,
            detail="Speech generation failed. Please try again."
        )