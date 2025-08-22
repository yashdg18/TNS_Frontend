let board = Array(9).fill("");
let currentPlayer = "X";

// Get players from localStorage or default
let player1 = localStorage.getItem("player1") || "Player 1";
let player2 = localStorage.getItem("player2") || "Player 2";

let mode = new URLSearchParams(window.location.search).get("mode") || "friend";

let player1TimeLeft = 10;
let player2TimeLeft = 10;
let player1TimerInterval;
let player2TimerInterval;

let totalGameTime = 0;
let totalTimerInterval;

// Show title
document.getElementById("game-title").textContent = `${player1} vs ${player2}`;

// Render board
function renderBoard() {
    const boardDiv = document.getElementById("board");
    boardDiv.innerHTML = "";
    board.forEach((cell, index) => {
        const div = document.createElement("div");
        div.textContent = cell;
        div.onclick = () => makeMove(index);
        boardDiv.appendChild(div);
    });
}

// Start total game time counter
function startTotalTimer() {
    totalTimerInterval = setInterval(() => {
        totalGameTime++;
        document.getElementById("total-time").textContent = totalGameTime + "s";
    }, 1000);
}

// Start timer for current player
function startTurnTimer() {
    stopTimers(); // stop previous timers

    if (currentPlayer === "X") {
        player1TimeLeft = 10;
        document.getElementById("player1-timer").textContent = player1TimeLeft;
        player1TimerInterval = setInterval(() => {
            player1TimeLeft--;
            document.getElementById("player1-timer").textContent = player1TimeLeft;
            if (player1TimeLeft <= 0) switchPlayer();
        }, 1000);
    } else {
        player2TimeLeft = 10;
        document.getElementById("player2-timer").textContent = player2TimeLeft;
        player2TimerInterval = setInterval(() => {
            player2TimeLeft--;
            document.getElementById("player2-timer").textContent = player2TimeLeft;
            if (player2TimeLeft <= 0) switchPlayer();
        }, 1000);
    }
}

// Stop all timers
function stopTimers() {
    clearInterval(player1TimerInterval);
    clearInterval(player2TimerInterval);
}

// Player makes a move
function makeMove(index) {
    if (board[index] !== "") return;
    board[index] = currentPlayer;
    renderBoard();

    if (checkWinner()) {
        endGame(`${currentPlayer === "X" ? player1 : player2} Wins! 🎉`);
        return;
    }

    if (!board.includes("")) {
        endGame("It's a Draw!");
        return;
    }

    switchPlayer();
}

// Switch player
function switchPlayer() {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    if (mode === "computer" && currentPlayer === "O") {
        let emptyCells = board.map((val, i) => val === "" ? i : null).filter(i => i !== null);
        let move = emptyCells[Math.floor(Math.random() * emptyCells.length)];
        setTimeout(() => makeMove(move), 500);
    }
    startTurnTimer();
}

// Check winner
function checkWinner() {
    const winPatterns = [
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
    ];
    return winPatterns.some(pattern => {
        let [a,b,c] = pattern;
        return board[a] && board[a] === board[b] && board[a] === board[c];
    });
}

// End game
function endGame(message) {
    stopTimers();
    clearInterval(totalTimerInterval);
    document.getElementById("winner-message").classList.remove("hidden");
    document.getElementById("winner-message").textContent =
        `${message} | Total Time: ${totalGameTime}s`;
}

// Reset game
function resetGame() {
    board = Array(9).fill("");
    currentPlayer = "X";
    totalGameTime = 0;
    renderBoard();
    startTotalTimer();
    startTurnTimer();
    document.getElementById("winner-message").classList.add("hidden");
}

// Start game
renderBoard();
startTotalTimer();
startTurnTimer();
