import aiohttp
import asyncio
import uuid
import logging
from ..config import settings

logger = logging.getLogger(__name__)

class ComfyUIClient:
    """Client for triggering programmatic image generations via ComfyUI."""

    def __init__(self):
        self.server_address = settings.comfyui_url.rstrip("/")
        self.client_id = str(uuid.uuid4())
        
    async def generate_image(self, prompt_text: str, style: str = "Cinematic") -> str:
        """
        Submits a workflow to ComfyUI and retrieves the generated image URL.
        """
        if not self.server_address:
            logger.info("COMFYUI_URL not configured. Skipping image generation.")
            return ""
            
        workflow = {
            "3": {
                "class_type": "KSampler",
                "inputs": {
                    "seed": 12345,
                    "steps": 20,
                    "cfg": 8,
                    "sampler_name": "euler",
                    "scheduler": "normal",
                    "denoise": 1,
                    "model": ["4", 0],
                    "positive": ["6", 0],
                    "negative": ["7", 0],
                    "latent_image": ["5", 0]
                }
            },
            "6": {
                "class_type": "CLIPTextEncode",
                "inputs": {
                    "text": f"{style} style, {prompt_text}",
                    "clip": ["4", 1]
                }
            }
        }
        
        try:
            async with aiohttp.ClientSession() as session:
                payload = {"prompt": workflow, "client_id": self.client_id}
                logger.info(f"Submitting image prompt to ComfyUI: {self.server_address}")
                async with session.post(f"{self.server_address}/prompt", json=payload) as resp:
                    resp.raise_for_status()
                    data = await resp.json()
                    prompt_id = data.get("prompt_id")
                    
                if prompt_id:
                    # Poll for completion
                    for _ in range(30):
                        await asyncio.sleep(2)
                        async with session.get(f"{self.server_address}/history/{prompt_id}") as hist_resp:
                            if hist_resp.status != 200:
                                continue
                            hist_data = await hist_resp.json()
                            if prompt_id in hist_data:
                                logger.info(f"Image generation complete for prompt {prompt_id}")
                                # In a real implementation, parse the filename and return the full URL to the /view endpoint
                                return f"{self.server_address}/view?filename=comfy_placeholder.png"
                                
            logger.warning("ComfyUI generation timed out.")
        except aiohttp.ClientError as e:
            logger.error(f"Network error calling ComfyUI: {e}")
        except Exception as e:
            logger.error(f"Unexpected error calling ComfyUI: {e}")
            
        return ""
