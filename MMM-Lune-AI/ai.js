const fetch = require("node-fetch");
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
  say.speak(text);
}

module.exports = { getAIResponse, speak };