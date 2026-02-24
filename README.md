# NodeAssistant

Personal local AI assistant built with:

- **Node.js + TypeScript**
- **Express**
- **SQLite (better-sqlite3)**
- **Zod** (runtime validation)
- **Ollama / Llama server** (local LLM)

On windows for now

---

## Objective

Build a local AI assistant  
with a clean backend architecture.

---

## Features

- Chat with a local LLM model
- Persist conversation history in SQLite
- Automatically reconstruct conversation context
- Expose a REST API usable from a mobile or web client over a private network

---

# Architecture

```
Client (mobile / web)
        ↓
Node API (Express + TS)
        ↓
SQLite (history storage)
        ↓
Llama Server (Ollama)
```

---

## Separation of Responsibilities

### 🟢 Node API

- Request validation (Zod)
- Context construction
- Database management
- Model invocation
- Structured response handling

### 🟡 SQLite

- Message storage
- Local persistence
- Conversational memory

### 🔵 Llama Server

- Text generation
- Runs locally (Ollama recommended)

---

# Tech Stack

- Node 20+
- TypeScript
- Express
- Axios
- better-sqlite3 (WAL mode)
- Zod
- Swagger (optional)

---

# Installation

## Prerequisites

- Node >= 20
- Ollama installed
- Model downloaded (example: `gemma3:1b`)

```bash
ollama pull gemma3:1b
```

---

## Clone & Install

```bash
git clone <repo>
cd NodeAssistant
npm install
```

---

## `.env` Configuration

Create a `.env` file at the root:

```
MODEL_URL=http://localhost:11434
MODEL_NAME=gemma3:1b
MODEL_CONTEXT=You are Jarvis...

STT_URL=http://127.0.0.1:8000/stt
TTS_URL=http://127.0.0.1:8001/tts

PORT=3000
```

No trailing slash in `MODEL_URL`

---

## Start the Project

Install pip dependencies first (good luck) :

```bash
cd services/stt
pip install -r requirements
cd ../..
cd services/tts
pip install -r requirements
```

```bash
npm run build
npm start
# or
npm run start:all   # also starts Python services
```

API available at:

```
http://localhost:3000
```

Swagger (if enabled):

```
http://localhost:3000/docs
```

---

# Database

SQLite runs in **WAL (Write-Ahead Logging)** mode.

Automatically generated files:

- `assistant.db`
- `assistant.db-wal`
- `assistant.db-shm`

These files are ignored via `.gitignore`.

---

# Memory Management

Messages are stored in SQLite.

On each request:

1. The last 20 messages are retrieved
2. The current message is appended
3. The model receives the full context
4. The assistant response is persisted

Current approach: **sliding window (LIMIT 20)**

---

# Security

Designed for private network usage.

### Recommendations:

- Do not expose the port publicly
- Add authentication for multi-device usage
- Do not expose the Llama server directly
- Use Docker for isolation (optional)

---

# Roadmap

- Multi-conversation support
- Multi-user support
- Streaming responses
- Token-based memory window
- Memory summarization
- Authentication middleware
- Docker deployment
