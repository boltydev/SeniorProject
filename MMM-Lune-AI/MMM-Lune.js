Module.register("MMM-AI-Lune", {
  defaults: {
    text: "Ask me anything..."
  },

  start() {
    this.response = this.config.text;
    this.video = document.createElement("video");
    this.video.autoplay = true;

  // Get camera access
    navigator.mediaDevices.getUserMedia({ video: true })
      .then((stream) => {
        this.video.srcObject = stream;
      })
      .catch((err) => {
        console.error("Camera error:", err);
      });

  // Initialize MediaPipe AFTER camera
    this.initializeFaceMesh();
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