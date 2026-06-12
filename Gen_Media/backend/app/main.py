import logging
from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from .orchestrator import Orchestrator

# Setup basic logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="Gen Media Automation Pipeline",
    description="An orchestrator for Generative AI (Gemini, ComfyUI, Kokoro TTS)",
    version="1.0.0"
)

# Allow React frontend to connect
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Instantiate orchestrator once
orchestrator = Orchestrator()

@app.get("/")
def read_root():
    return {"status": "ok", "message": "Gen Media Pipeline running."}

@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    logger.info("New WebSocket client connected.")
    try:
        while True:
            data = await websocket.receive_json()
            message = data.get("message", "")
            prefs = data.get("preferences", {})
            
            await websocket.send_json({"type": "status", "status": "thinking"})
            
            result = await orchestrator.process_turn(message, prefs)
            
            await websocket.send_json({
                "type": "turn_response",
                "text": result.get("text"),
                "media": result.get("media", {})
            })
            
    except WebSocketDisconnect:
        logger.info("WebSocket client disconnected.")
