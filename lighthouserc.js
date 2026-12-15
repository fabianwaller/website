module.exports = {
  ci: {
    collect: {
      url: ["http://localhost:3000/"],
      startServerCommand: "pnpm start --hostname localhost --port 3000",
      startServerReadyPattern: "Ready in",
    },
    upload: {
      target: "filesystem",
      outputDir: "./lhci_reports",
    },
  },
};
