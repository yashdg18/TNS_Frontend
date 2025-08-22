document.getElementById("playerName").innerText = localStorage.getItem("playerName") || "Player";

function changeBackground() {
    document.body.style.background = '#' + Math.floor(Math.random()*16777215).toString(16);
}

function logout() {
    localStorage.removeItem("playerName");
    localStorage.removeItem("password");
    window.location.href = "index.html";
}
