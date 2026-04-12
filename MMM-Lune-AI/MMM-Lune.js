Module.register("MMM-Lune-AI", {
  start() {
    this.response = "Say something...";
  },

  getDom() {
    const wrapper = document.createElement("div");
    wrapper.innerHTML = this.response;
    return wrapper;
  },

  socketNotificationReceived(notification, payload) {
    if (notification === "AI_RESPONSE") {
      this.response = payload;
      this.updateDom();
    }
  },

  notificationReceived(notification, payload) {
    if (notification === "USER_INPUT") {
      this.sendSocketNotification("PROCESS_AI", payload);
    }
  }
});