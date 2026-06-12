import aiohttp
import base64
import logging
from ..config import settings

logger = logging.getLogger(__name__)

class KokoroClient:
    """Client for interacting with local Kokoro TTS endpoint."""

    def __init__(self):
        self.api_url = settings.kokoro_api_url.rstrip("/")
        
    async def generate_speech(self, text: str, voice: str = "af_heart") -> str:
        """
        Generates TTS audio and returns a base64 encoded data URI.
        """
        if not self.api_url:
            logger.info("KOKORO_API_URL not configured. Skipping TTS generation.")
            return ""
            
        try:
            async with aiohttp.ClientSession() as session:
                payload = {
                    "model": "kokoro",
                    "input": text,
                    "voice": voice,
                    "response_format": "mp3"
                }
                logger.info(f"Requesting TTS from Kokoro at {self.api_url}")
                async with session.post(f"{self.api_url}/v1/audio/speech", json=payload) as resp:
                    if resp.status == 200:
                        audio_data = await resp.read()
                        b64_audio = base64.b64encode(audio_data).decode("utf-8")
                        logger.info("TTS generation successful.")
                        return f"data:audio/mp3;base64,{b64_audio}"
                    else:
                        error_text = await resp.text()
                        logger.error(f"Kokoro API Error ({resp.status}): {error_text}")
        except aiohttp.ClientError as e:
            logger.error(f"Network error calling Kokoro TTS: {e}")
        except Exception as e:
            logger.error(f"Unexpected error calling Kokoro TTS: {e}")
            
        return ""
