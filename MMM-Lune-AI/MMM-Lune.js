Module.register("MMM-AI-Lune", {
  defaults: {
    text: "Ask me anything..."
  },

  start() {
    this.response = this.config.text;
  },

  getDom() {
    const wrapper = document.createElement("div");
    wrapper.innerHTML = this.response;
    wrapper.style.fontSize = "20px";
    return wrapper;
  },

  notificationReceived(notification, payload) {
    if (notification === "USER_INPUT") {
      this.sendSocketNotification("PROCESS_AI", payload);
    }
  },

  socketNotificationReceived(notification, payload) {
    if (notification === "AI_RESPONSE") {
      this.response = payload;
      this.updateDom();
    }
  }
});