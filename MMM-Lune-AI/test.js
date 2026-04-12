const readline = require("readline-sync");
const { getAIResponse, speak } = require("./ai");

console.log("🧠 Local AI Assistant Test Mode");
console.log("Type 'exit' to quit\n");

async function runAssistant() {
  while (true) {
    try {
      // 1. Get user input
      const input = readline.question("You: ");

      // 2. Exit condition
      if (input.toLowerCase() === "exit") {
        console.log("👋 Exiting assistant...");
        break;
      }

      console.log("Thinking... 🤔");

      // 3. Get AI response (from Ollama)
      const response = await getAIResponse(input);

      // 4. Print response
      console.log("AI:", response);

      // 5. Speak response (TTS)
      speak(response);

    } catch (error) {
      console.error("❌ Error:", error.message);
    }
  }
}

runAssistant();