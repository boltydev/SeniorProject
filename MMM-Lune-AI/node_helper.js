const { getAIResponse, speak, stopSpeaking } = require("./ai");

let isProcessing = false;
let isStopped = false;

socketNotificationReceived: async function(notification, payload) {
  if (notification === "PROCESS_AI") {

    // 🛑 STOP command
    if (
      payload.userInput &&
      payload.userInput.toLowerCase().includes("stop")
    ) {
      console.log("🛑 STOP command received");

      isStopped = true;
      stopSpeaking();

      return;
    }

    // ▶️ Resume command (optional)
    if (
      payload.userInput &&
      payload.userInput.toLowerCase().includes("resume")
    ) {
      console.log("▶️ RESUME command");

      isStopped = false;
      return;
    }

    // ⛔ Block AI if stopped
    if (isStopped) {
      console.log("⛔ AI blocked (stopped)");
      return;
    }

    try {
      stopSpeaking();

      const response = await getAIResponse(
        payload.userInput,
        payload.faceData
      );

      speak(response);

      this.sendSocketNotification("AI_RESPONSE", response);

    } catch (error) {
      console.error(error);
    }
  }
}