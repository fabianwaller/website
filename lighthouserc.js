module.exports = {
  ci: {
    collect: {
      url: ["http://127.0.0.1:3000/"],
      startServerCommand: "pnpm start --hostname 127.0.0.1 --port 3000",
      startServerReadyPattern: "Ready in",
    },
    upload: {
      target: "filesystem",
      outputDir: "./lhci_reports",
    },
  },
};
