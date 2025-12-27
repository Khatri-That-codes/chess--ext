function loadChessJS(callback) {
  if (window.Chess) return callback();

  const script = document.createElement("script");
  script.src = "https://unpkg.com/chess.js@1.0.0/chess.min.js";
  script.onload = callback;
  document.head.appendChild(script);
}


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
  loadChessJS(() => {
    const moves = getMoves();
    const positions = generatePositions(moves);

    document.getElementById("analysis-output").textContent =
      positions
        .map(p => `${p.moveNumber}. ${p.san}\n${p.fenAfter}`)
        .join("\n\n");

    chrome.runtime.sendMessage({
      type: "ANALYZE_GAME",
      positions
    });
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


function generatePositions(moves) {
  const chess = new Chess();
  const positions = [];

  for (let i = 0; i < moves.length; i++) {
    const move = moves[i];

    positions.push({
      moveNumber: i + 1,
      san: move,
      fenBefore: chess.fen()
    });

    const result = chess.move(move, { sloppy: true });

    if (!result) {
      console.warn("Illegal move:", move);
      break;
    }

    positions[positions.length - 1].fenAfter = chess.fen();
  }

  return positions;
}

