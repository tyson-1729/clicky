const { invoke } = window.__TAURI__.core;

const micBtn = document.getElementById('mic-btn');
const transcriptText = document.getElementById('transcript-text');
const transcriptPlaceholder = document.getElementById('transcript-placeholder');
const explainBtn = document.getElementById('explain-btn');
const statusEl = document.getElementById('status');
const fallbackInput = document.getElementById('fallback-input');
const textInput = document.getElementById('text-input');

let isRecording = false;
let recognition = null;
let currentTranscript = '';

// Check for Web Speech API support
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.interimResults = true;
  recognition.lang = 'en-US';

  recognition.onresult = (event) => {
    let interim = '';
    let final_ = '';
    for (let i = 0; i < event.results.length; i++) {
      if (event.results[i].isFinal) {
        final_ += event.results[i][0].transcript;
      } else {
        interim += event.results[i][0].transcript;
      }
    }
    currentTranscript = final_ || interim;
    transcriptText.textContent = currentTranscript;
    transcriptPlaceholder.style.display = 'none';

    if (currentTranscript.trim()) {
      explainBtn.disabled = false;
    }
  };

  recognition.onerror = (event) => {
    console.error('Speech error:', event.error);
    stopRecording();
    if (event.error === 'not-allowed') {
      setStatus('Microphone access denied. Use text input instead.', true);
      showFallback();
    } else {
      setStatus('Speech error: ' + event.error, true);
    }
  };

  recognition.onend = () => {
    stopRecording();
  };
} else {
  // No speech API - show text input fallback
  showFallback();
  micBtn.style.display = 'none';
  setStatus('Type your question below');
}

function showFallback() {
  fallbackInput.style.display = 'block';
  textInput.addEventListener('input', () => {
    currentTranscript = textInput.value;
    explainBtn.disabled = !currentTranscript.trim();
  });
  textInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && currentTranscript.trim()) {
      startExplain();
    }
  });
}

function startRecording() {
  if (!recognition) return;
  isRecording = true;
  micBtn.classList.add('recording');
  setStatus('Listening... Speak your question');
  recognition.start();
}

function stopRecording() {
  isRecording = false;
  micBtn.classList.remove('recording');
  if (currentTranscript.trim()) {
    setStatus('Ready! Click "Start Explain"');
  } else {
    setStatus('Press the mic to speak');
  }
}

micBtn.addEventListener('click', () => {
  if (isRecording) {
    recognition.stop();
  } else {
    startRecording();
  }
});

explainBtn.addEventListener('click', startExplain);

async function startExplain() {
  if (!currentTranscript.trim()) return;

  explainBtn.disabled = true;
  setStatus('Launching visual explanation...');

  try {
    await invoke('start_explain', { query: currentTranscript.trim() });
  } catch (err) {
    setStatus('Error: ' + err, true);
    explainBtn.disabled = false;
  }
}

function setStatus(msg, isError = false) {
  statusEl.textContent = msg;
  statusEl.className = 'status' + (isError ? ' error' : '');
}

// Re-enable UI when overlay is closed and main window is shown again
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    explainBtn.disabled = !currentTranscript.trim();
    setStatus('Ready! Click "Start Explain" or record again');
  }
});
