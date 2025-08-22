let board = Array(9).fill("");
let currentPlayer = "X";

let player1 = localStorage.getItem("player1") || "Player 1";
let player2 = localStorage.getItem("player2") || "Player 2";

let mode = new URLSearchParams(window.location.search).get("mode") || "friend";

// Timers
let timerInterval;
let player1Time = 10;
let player2Time = 10;
let totalGameTime = 0;
let totalTimerInterval;

document.getElementById("p1-name").textContent = player1;
document.getElementById("p2-name").textContent = player2;

function renderBoard() {
    let boardDiv = document.getElementById("board");
    boardDiv.innerHTML = "";
    board.forEach((cell, index) => {
        let div = document.createElement("div");
        div.textContent = cell;
        div.onclick = () => makeMove(index);
        boardDiv.appendChild(div);
    });
}

function startPlayerTimer() {
    clearInterval(timerInterval);

    timerInterval = setInterval(() => {
        if (currentPlayer === "X") {
            player1Time--;
            document.getElementById("p1-timer").textContent = player1Time;
            if (player1Time <= 0) {
                switchPlayer();
            }
        } else {
            player2Time--;
            document.getElementById("p2-timer").textContent = player2Time;
            if (player2Time <= 0) {
                switchPlayer();
            }
        }
    }, 1000);
}

function startTotalTimer() {
    totalTimerInterval = setInterval(() => {
        totalGameTime++;
        document.getElementById("total-time").textContent = totalGameTime;
    }, 1000);
}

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

function switchPlayer() {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    if (currentPlayer === "X") {
        player1Time = 10;
    } else {
        player2Time = 10;
    }
    startPlayerTimer();
}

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

function endGame(message) {
    clearInterval(timerInterval);
    clearInterval(totalTimerInterval);
    document.getElementById("winner-message").classList.remove("hidden");
    document.getElementById("winner-message").textContent = `${message} | Total Time: ${totalGameTime}s`;
}

function resetGame() {
    board = Array(9).fill("");
    currentPlayer = "X";
    player1Time = 10;
    player2Time = 10;
    totalGameTime = 0;
    renderBoard();
    startPlayerTimer();
    startTotalTimer();
}

renderBoard();
startPlayerTimer();
startTotalTimer();
