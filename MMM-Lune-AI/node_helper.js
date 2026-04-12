const NodeHelper = require("node_helper");
const { getAIResponse, speak } = require("./ai");

module.exports = NodeHelper.create({
  start() {
    console.log("AI Assistant started");
  },

  socketNotificationReceived: async function(notification, payload) {
    if (notification === "PROCESS_AI") {
      try {
        const response = await getAIResponse(payload);

        speak(response); // TTS

        this.sendSocketNotification("AI_RESPONSE", response);
      } catch (err) {
        console.error(err);
        this.sendSocketNotification("AI_RESPONSE", "Error occurred");
      }
    }
  }
});