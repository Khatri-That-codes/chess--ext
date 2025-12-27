chrome.runtime.OnMessage.addListener((msg, sender) =>{
    if (msg.type === "ANALYSIS_GAME") {
        console.log("Received PGN: ", msg.pgn);
}
});
