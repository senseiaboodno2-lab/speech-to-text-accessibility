const output = document.getElementById("output");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const status = document.getElementById("status");

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

if (!SpeechRecognition) {
  status.textContent = "❌ Speech recognition not supported";
  output.textContent = "Please use Google Chrome.";
  throw new Error("SpeechRecognition not supported");
}

const recognition = new SpeechRecognition();

// 🔧 Settings tuned for reliability
recognition.continuous = true;
recognition.interimResults = false;
recognition.lang = "en-US";

let listening = false;

// 🎧 When listening starts
recognition.onstart = () => {
  status.textContent = "🎧 Listening...";
};

// 📝 When speech is detected
recognition.onresult = (event) => {
  let transcript = "";

  for (let i = event.resultIndex; i < event.results.length; i++) {
    transcript += event.results[i][0].transcript;
  }

  output.textContent = transcript.trim();
};

// 🔁 Auto-restart if it stops unexpectedly
recognition.onend = () => {
  if (listening) {
    recognition.start();
  } else {
    status.textContent = "⏹ Stopped";
  }
};

// ❌ Error handling
recognition.onerror = (event) => {
  console.error("Speech recognition error:", event.error);
  status.textContent = "⚠️ Error: " + event.error;
};

// ▶️ Start button
startBtn.onclick = () => {
  if (!listening) {
    listening = true;
    recognition.start();
  }
};

// ⏹ Stop button
stopBtn.onclick = () => {
  listening = false;
  recognition.stop();
};
