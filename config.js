
const CONFIG = {
  appName: "KoredeAI",
  version: "1.0.0",

  features: {
    imageGeneration: true,
    imageEditing: true,
    videoCreation: true,
    voiceGeneration: true,
    musicGeneration: true
  },

  video: {
    formats: ["16:9", "9:16", "1:1"],
    maxImages: 30,
    defaultResolution: "720p"
  },

  storage: {
    maxUploadSize: 100 * 1024 * 1024
  }
};

if (typeof module !== "undefined") {
  module.exports = CONFIG;
}
