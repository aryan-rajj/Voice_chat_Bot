const micBtn = document.getElementById("micBtn");
const userText = document.getElementById("userText");
const botText = document.getElementById("botText");

// Check browser support
const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

if (!SpeechRecognition) {
  alert("Speech Recognition not supported. Use Google Chrome.");
}

const recognition = new SpeechRecognition();

recognition.lang = "en-US";
recognition.continuous = false;
recognition.interimResults = false;

// DEBUG LOGS
recognition.onstart = () => {
  console.log("🎤 Listening...");
};

recognition.onspeechend = () => {
  console.log("🛑 Speech ended");
  recognition.stop();
};

recognition.onerror = (event) => {
  console.error("❌ Speech recognition error:", event.error);
};

recognition.onresult = async (event) => {
  const text = event.results[0][0].transcript;
  console.log("✅ You said:", text);

  userText.innerText = text;

  try {
    const res = await fetch("https://voice-chat-bot-9xuq.onrender.com/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: text }),
    });

    const data = await res.json();
    botText.innerText = data.reply;

    speak(data.reply);
  } catch (err) {
    console.error("❌ Backend error:", err);
  }
};

micBtn.onclick = () => {
  console.log("🎙️ Mic button clicked");
  recognition.start();
};

function speak(text) {
  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = "en-US";
  speech.rate = 1;
  speech.pitch = 1;
  window.speechSynthesis.speak(speech);
}
