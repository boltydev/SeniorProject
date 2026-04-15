const say = require("say");

async function getAIResponse(prompt) {
  const res = await fetch("http://localhost:11434/api/generate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "llama3",
      prompt: prompt,
      stream: false
    })
  });

  const data = await res.json();
  return data.response;
}

function speak(text) {
  stopSpeaking(); // stop any current speech first

  isSpeaking = true;

  say.speak(text, null, 1.0, (err) => {
    isSpeaking = false;
    if (err) console.error(err);
  });
}

function stopSpeaking() {
  console.log("🛑 Stopping speech");
  say.stop();
  isSpeaking = false;
}

module.exports = { getAIResponse, speak };