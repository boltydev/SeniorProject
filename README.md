# SeniorProject - Lune Ai Assistant

# 🧠 MMM-AI-Assistant – Prerequisites & Setup Guide

This document outlines all required dependencies and setup steps needed to run the AI assistant both **standalone (test mode)** and inside **MagicMirror²**.

---

# 📦 Prerequisites

Before running this project, ensure the following are installed on your system:

---

## 1. Node.js (Required)

* **Version:** 18 or higher
* Check installed version:

```bash
node -v
```

* Download: https://nodejs.org/

👉 Node 18+ is required for built-in `fetch` support.

---

## 2. npm (Node Package Manager)

* Comes with Node.js
* Verify installation:

```bash
npm -v
```

---

## 3. Ollama (Local AI Runtime)

This project uses a **local large language model** via Ollama.

### Install Ollama:

https://ollama.com

### Pull required model:

```bash
ollama pull llama3
```

### Run the model:

```bash
ollama run llama3
```

👉 This must be running BEFORE starting the assistant.

---

## 4. Operating System Requirements

### macOS

* Fully supported ✅
* Built-in TTS works out of the box

### Windows

* Supported ⚠️
* TTS depends on installed system voices

### Linux (Optional)

* May require additional speech engines (e.g., `espeak`)

---

## 5. Text-to-Speech Dependency

This project uses the Node package:

```bash
npm install say
```

### Notes:

* macOS → uses native `say` voices
* Windows → uses SAPI voices (may differ)
* Ensure system audio is enabled

---

## 6. Additional Node Packages

Install all required dependencies:

```bash
npm install
```

Or manually:

```bash
npm install say readline-sync
```

---

# 🧪 Standalone Testing Requirements

To run the assistant outside MagicMirror:

### Required file:

* `test.js`

### Run:

```bash
node test.js
```

---

# 🪞 MagicMirror² Integration (Optional)

To use this inside MagicMirror²:

### Install MagicMirror²:

https://magicmirror.builders/

### Place module in:

```bash
~/MagicMirror/modules/MMM-AI-Assistant
```

### Start MagicMirror:

```bash
npm run start
```

---

# 🔊 (Optional) Voice Configuration

### macOS – list voices:

```bash
say -v ?
```

Example:

```text
Serena (British Female)
Samantha
Alex
```

---

# ⚠️ Common Issues

### ❌ Ollama not running

* AI will not respond
* Fix: run `ollama run llama3`

---

### ❌ No speech output

* Check system volume
* Verify `say` works manually:

```bash
say "Hello"
```

---

### ❌ Module errors (missing packages)

Run:

```bash
npm install
```

---

# ✅ Summary Checklist

Before running, ensure:

* [ ] Node.js 18+ installed
* [ ] npm installed
* [ ] Ollama installed
* [ ] `llama3` model downloaded
* [ ] Ollama running
* [ ] Dependencies installed (`npm install`)
* [ ] Audio working (for TTS)

---

# 🚀 You're Ready!

Once all prerequisites are complete, you can:

* Run locally → `node test.js`
* Run in MagicMirror → `npm run start`

---

# 📌 Notes

This project is designed to:

* Run **fully locally** (no external APIs)
* Be **cross-platform compatible**
* Integrate seamlessly into MagicMirror²

---

Enjoy building your AI assistant 🧠🔊
