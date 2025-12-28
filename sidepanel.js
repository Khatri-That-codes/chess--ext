

let stockfish = new Worker('stockfish.js');
let currentScore = 0;
let moveHistory = []; // To keep track of moves

// 1. Initialize Stockfish
stockfish.postMessage('uci');
stockfish.postMessage('ucinewgame');
stockfish.postMessage('isready');

stockfish.onmessage = function(event) {
  const line = event.data;
  
  // Look for evaluation scores in Stockfish output
  if (line.includes('score cp')) {
    const match = line.match(/score cp (-?\d+)/);
    if (match) {
      const newScore = parseInt(match[1]);
      checkMoveQuality(currentScore, newScore);
      currentScore = newScore;
    }
  }
};

// 2. The Logic to find Blunders
function checkMoveQuality(oldScore, newScore) {
  const loss = oldScore - newScore; // Simplified for White
  
  const statusEl = document.getElementById('status');
  const blunderEl = document.getElementById('blunders');

  if (loss > 200) { // 200 centipawns = 2 points
    blunderEl.innerText = parseInt(blunderEl.innerText) + 1;
    statusEl.innerText = "Found a Blunder!";
  } else if (loss > 100) {
    document.getElementById('mistakes').innerText = 
      parseInt(document.getElementById('mistakes').innerText) + 1;
  }
}

// 3. Trigger Analysis (Temporary button for testing)
document.getElementById('analyze-btn').addEventListener('click', () => {
  // Example: Starting position, engine thinks for 1 second
  stockfish.postMessage('position startpos');
  stockfish.postMessage('go movetime 1000');
});