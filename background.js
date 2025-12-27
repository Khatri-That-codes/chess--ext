chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === "ANALYZE_GAME") {
    console.log("Received PGN:", msg.pgn);
  }
});
