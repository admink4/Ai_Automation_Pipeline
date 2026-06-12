import asyncio
import logging
from pydantic import BaseModel, Field
from typing import List, Dict, Any

from .clients.gemini import GeminiClient
from .clients.comfyui import ComfyUIClient
from .clients.kokoro import KokoroClient

logger = logging.getLogger(__name__)

class ToolCall(BaseModel):
    name: str = Field(description="Name of the tool to call, e.g., 'displayImage', 'speak', 'updateMap'")
    args: Dict[str, Any] = Field(description="Arguments for the tool")

class TurnResponse(BaseModel):
    text: str = Field(description="The narrative response")
    functionCalls: List[ToolCall] = Field(default_factory=list, description="List of media/tool commands")

class Orchestrator:
    """Manages the generation pipeline connecting Gemini, ComfyUI, and Kokoro TTS."""
    
    def __init__(self):
        self.gemini = GeminiClient()
        self.comfyui = ComfyUIClient()
        self.kokoro = KokoroClient()
        self.history: List[Dict[str, Any]] = []

    async def process_turn(self, user_message: str, prefs: dict = None) -> Dict[str, Any]:
        """
        Process a single turn: Get Gemini response, then trigger media generation asynchronously.
        """
        if prefs is None:
            prefs = {}
            
        enable_image = prefs.get("enableImage", True)
        enable_tts = prefs.get("enableTTS", True)
        personality = prefs.get("personality", "Dungeon Master AI")
        art_style = prefs.get("artStyle", "Cinematic")
        
        system_instruction = f"You are a {personality}. Provide narrative text and use functionCalls to trigger media."
        
        if enable_image:
            system_instruction += f"\n- displayImage: {{ 'prompt': 'visual description tailored for a {art_style} style' }}"
            
        if enable_tts:
            system_instruction += "\n- speak: { 'dialogue': 'spoken text', 'voiceId': 'af_heart' }"
            
        system_instruction += """

Respond strictly with a valid JSON object matching this structure:
{
  "text": "Your narrative response here...",
  "functionCalls": [
    { "name": "toolName", "args": { "arg1": "value" } }
  ]
}
If a tool/option is not listed above, do not call it. Do not include markdown formatting like ```json in the output, just raw JSON.
"""
        
        logger.info(f"Processing turn for message: '{user_message}'")
        self.history.append({"role": "user", "parts": [{"text": user_message}]})
        
        # Step 1: Call Gemini
        response_data = await self.gemini.generate_response(
            system_instruction=system_instruction,
            contents=self.history,
            response_schema=TurnResponse
        )
        
        if isinstance(response_data, dict):
            text = response_data.get("text", "")
            function_calls = response_data.get("functionCalls", [])
        else:
            text = str(response_data)
            function_calls = []

        self.history.append({"role": "model", "parts": [{"text": text}]})
        
        # Step 2: Execute Media Pipelines Asynchronously
        tasks = []
        results = {"text": text, "media": {}}
        
        for call in function_calls:
            name = call.get("name")
            args = call.get("args", {})
            
            if name == "displayImage" and enable_image:
                prompt = args.get("prompt", "")
                tasks.append(self._generate_and_store_image(prompt, art_style, results))
            elif name == "speak" and enable_tts:
                dialogue = args.get("dialogue", "")
                voice = args.get("voiceId", "af_heart")
                tasks.append(self._generate_and_store_audio(dialogue, voice, results))
                
        if tasks:
            logger.info(f"Awaiting {len(tasks)} parallel media generation tasks.")
            await asyncio.gather(*tasks)
            
        return results
        
    async def _generate_and_store_image(self, prompt: str, style: str, results: Dict[str, Any]):
        url = await self.comfyui.generate_image(prompt, style=style)
        results.setdefault("media", {})["image_url"] = url
        
    async def _generate_and_store_audio(self, dialogue: str, voice: str, results: Dict[str, Any]):
        audio_data = await self.kokoro.generate_speech(dialogue, voice)
        results.setdefault("media", {})["audio_data"] = audio_data
