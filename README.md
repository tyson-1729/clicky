# Clicky - Visual Explainer

A Tauri v2 desktop app that lets you **speak a question** and watch an AI **draw the explanation live** on your screen.

## How It Works

1. Click the **microphone button** and speak your question (e.g., "Explain Pythagorean theorem")
2. Click **Start Explain**
3. A fullscreen overlay appears and GPT-4o draws a visual explanation in real-time with animated neon graphics

## Prerequisites

1. **Rust** - Install from https://rustup.rs
2. **Tauri CLI** - After Rust is installed:
   ```bash
   cargo install tauri-cli --version "^2.0"
   ```
3. **WebView2** - Pre-installed on Windows 10/11. If missing, download from https://developer.microsoft.com/en-us/microsoft-edge/webview2/
4. **OpenAI API Key** - Get one from https://platform.openai.com/api-keys

## Setup

Set your OpenAI API key as an environment variable:

```powershell
# PowerShell (current session)
$env:OPENAI_API_KEY = "sk-your-key-here"

# Or set it permanently via System Settings > Environment Variables
```

## Run (Development)

```bash
cd clicky
cargo tauri dev
```

## Build (Production)

```bash
cargo tauri build
```

The installer will be in `src-tauri/target/release/bundle/`.

## Controls

- **ESC** or **✕ button** - Close the drawing overlay
- **Microphone** - Toggle voice recording
- **Text input** - Fallback if microphone isn't available

## Tech Stack

- **Rust + Tauri v2** - Desktop app framework
- **OpenAI GPT-4o** - Generates structured drawing commands via streaming
- **HTML5 Canvas** - Renders animated drawings with neon glow effects
- **Web Speech API** - Browser-native speech recognition
