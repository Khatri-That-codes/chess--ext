function injectSidebar() {
    if (document.getElementById("chess-review-sidebar")) return; // Sidebar already exists

    const sidebar = document.createElement("div");
    sidebar.id = "chess-review-sidebar";
    sidebar.innerHTML = `
        <h3> Game Reviewer </h3>
        <button id="analyze-game-btn"> Analyze Game </button>
        <pre id="analysis-results">Reviewing...</pre>
    `;
    
    document.body.appendChild(sidebar);

    document.getElementById("analyze-btn").addEventListener("click", analyzeGame);
}

function getMoves() {
    return [...document.querySelectorAll('.move')].map(moveElem => moveElem.innerText.trim()).filter(Boolean);


}


function buildPGN(moves) {
    let pgn = "";
    for (let i = 0; i < moves.length; i+=2) {
        const moveNum = i / 2 + 1;
        pgn += `${moveNum}. ${moves[i] || ""} ${moves[i + 1] || ""} `;
  }
  return pgn.trim();
}


// Analyze the game by sending moves to the background script
function analyzeGame() {
  const moves = getMoves();
  const pgn = buildPGN(moves);

  document.getElementById("analysis-output").textContent =
    "Analyzing...\n\n" + pgn;

  chrome.runtime.sendMessage({
    type: "ANALYZE_GAME",
    pgn
  });
}


//auto inject sidebar on page load
function waitForLichess() {
  const interval = setInterval(() => {
    const moveList = document.querySelector("move");
    if (moveList) {
      injectSidebar();
      clearInterval(interval);
    }
  }, 500);
}

waitForLichess();

