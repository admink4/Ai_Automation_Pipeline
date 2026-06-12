<div align="center">

# 🐉 Nexus Forge AI (Dungeon Master AI)
**An end-to-end automated content generation pipeline designed to orchestrate multiple generative AI models and synthesize immersive, structured media outputs.**

[![FastAPI](https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Python](https://img.shields.io/badge/python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54)](https://www.python.org/)

</div>

---

## 🌟 Overview

**Nexus Forge AI** is a highly capable orchestration engine that integrates state-of-the-art AI models to create rich, multi-modal interactive experiences. Originally conceptualized as an AI Dungeon Master, the system takes user input and generates dynamic narratives, accompanying visual scenes, and immersive text-to-speech audio in real-time.

### ✨ Key Features

- **🧠 Advanced Orchestration Layer:** Processes complex, structured JSON narratives dynamically using the Gemini 1.5 Flash API.
- **⚡ Asynchronous Pipelines:** Robust asynchronous management of data flow to ensure smooth, non-blocking multi-API communications.
- **🎨 Visual Generation:** Context-aware, programmatic image generation powered by **ComfyUI**.
- **🗣️ Audio Synthesis:** High-quality, real-time voice and narrative audio generation using **Kokoro TTS**.
- **💻 Modern UI:** A slick, dark-themed React + Vite frontend styled with Tailwind CSS, supporting real-time WebSocket updates for optimistic, snappy chat interactions.

---

## 🏗️ System Architecture

The project is split into a robust **Python backend** (FastAPI) and a modern **React frontend** (Vite + TS).

```text
Gen_Media/
├── backend/
│   ├── .env                      # Environment variables
│   ├── requirements.txt
│   └── app/
│       ├── config.py             # Pydantic Settings
│       ├── main.py               # FastAPI Entrypoint (WebSocket Server)
│       ├── orchestrator.py       # Async Pipeline Manager
│       └── clients/
│           ├── comfyui.py        # Image Gen Integration (ComfyUI)
│           ├── gemini.py         # Google GenAI Integration (Gemini 1.5)
│           └── kokoro.py         # Audio TTS Integration (Kokoro)
├── frontend/
│   └── src/
│       ├── App.tsx               # Main React UI (ChatBox & SceneViewer)
│       └── services/
│           └── backendService.ts # WebSocket Client
├── start.bat                     # 1-Click Automation Setup Script
└── colab_comfyui_tunnel.ipynb    # Google Colab Setup for ComfyUI Tunnels
```

---

## 🚀 Quick Start Guide

### Prerequisites
- [Python 3.10+](https://www.python.org/downloads/)
- [Node.js](https://nodejs.org/en/) (For the frontend UI)

### 1. Setup the Backend Environment
Inside the `backend` folder, duplicate the `.env.example` file, rename it to `.env`, and provide your API keys:

```env
GEMINI_API_KEY=your_actual_gemini_key_here
COMFYUI_URL=https://your-cloudflare-tunnel.trycloudflare.com
KOKORO_API_URL=http://127.0.0.1:8880
```
> **💡 Tip:** If you aren't using ComfyUI or Kokoro TTS locally, you can disable them in the UI! The backend will gracefully skip those generation steps and only return the narrative text.

### 2. Run the Automation Script (Windows)
Double click the `start.bat` script located in the root folder, or execute it from your terminal:
```bash
.\start.bat
```
This script handles the full setup process:
1. Creates a Python virtual environment.
2. Installs Backend dependencies (`requirements.txt`).
3. Launches the FastAPI WebSockets server.
4. Installs Frontend UI dependencies (`npm install`).
5. Launches the Vite Frontend in your default browser.

### 3. Manual Setup (Mac/Linux)
If you are not on Windows, you can start the components manually.

**Terminal 1 (Backend):**
```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm install
npm run dev
```

---

## 🤝 Contributing
Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License
This project is open-source and available under the standard MIT License.
