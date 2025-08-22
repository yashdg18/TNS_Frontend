document.getElementById("send-btn")?.addEventListener("click", function () {
    let msg = document.getElementById("chat-input").value;
    if (msg.trim() !== "") {
        let box = document.getElementById("chat-box");
        let p = document.createElement("p");
        p.textContent = msg;
        box.appendChild(p);
        document.getElementById("chat-input").value = "";
    }
});

document.addEventListener("DOMContentLoaded", function () {
    let wins = localStorage.getItem("totalWins") || 0;
    document.getElementById("flair-points").textContent = "Total Wins: " + wins;
});
