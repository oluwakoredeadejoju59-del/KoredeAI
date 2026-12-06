
const KoredeAPI = {
  baseURL: "",

  async request(endpoint, options = {}) {
    const response = await fetch(
      `${this.baseURL}/api${endpoint}`,
      options
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Something went wrong");
    }

    return data;
  },

  status() {
    return this.request("/status");
  },

  upload(files) {
    const formData = new FormData();

    for (const file of files) {
      formData.append("files", file);
    }

    return this.request("/upload", {
      method: "POST",
      body: formData
    });
  },

  generateImage(prompt, style) {
    return this.request("/generate-image", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, style })
    });
  },

  editImage(prompt, imageUrl) {
    return this.request("/edit-image", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, imageUrl })
    });
  },

  generateVoice(script, voice) {
    return this.request("/generate-voice", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ script, voice })
    });
  },

  generateMusic(prompt, mood) {
    return this.request("/generate-music", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, mood })
    });
  },

  createVideo(data) {
    return this.request("/create-video", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
  }
};

window.KoredeAPI = KoredeAPI;
