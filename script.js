// function logic context has been used from my prev 2 projects 

const sky = document.getElementById("night-sky");
const canvas = document.getElementById("connections");
const messageInput = document.getElementById("message-input");
const usernameInput = document.getElementById("username-input");
const sendButton = document.getElementById("send-button");
const file = document.getElementById("file-input");
const audio = document.getElementById("audio");
const panel = document.getElementById("message-panel");
const starName = document.getElementById("star-name");
const starMessage = document.getElementById("star-message");
const closePanel = document.getElementById("close-panel");
const ctx = canvas.getContext("2d");
let stars = [];

function createBackgroundStars() {
    for (let i = 0; i < 70; i++) {
        const dot = document.createElement("span");

        dot.className = "background-star";
        dot.style.left = Math.random() * 100 + "%";
        dot.style.top = Math.random() * 100 + "%";
        dot.style.opacity = Math.random() * 0.7 + 0.1;

        sky.appendChild(dot);
    }
}

createBackgroundStars();



sendButton.addEventListener("click", function () {
    const name = usernameInput.value.trim();
    const message = messageInput.value.trim();

    if (!name || !message) {
        alert("Please enter your name and message.");
        return;
    }

    if (name.length > 40 || message.length > 250) {
        alert("Your name or message is too long.");
        return;
    }

    const star = {
    name: name,
    message: message,
    x: 5 + Math.random() * 90,
    y: 5 + Math.random() * 90
    };

    stars.push(star);
    showStar(star);
    drawConnections();
    window.addEventListener("resize", drawConnections);
    localStorage.setItem("sonisphere-stars", JSON.stringify(stars));

    usernameInput.value = "";
    messageInput.value = "";
});


function showStar(star) {
    const dot = document.createElement("button");

    dot.textContent = "✦";
    dot.className = "star";

    dot.style.left = star.x + "%";
    dot.style.top = star.y + "%";

    dot.addEventListener("click", function () {
        starName.textContent = star.name;
        starMessage.textContent = star.message;
        panel.hidden = false;
    });

    sky.appendChild(dot);
}
closePanel.onclick = function() {
    panel.hidden = true;
};


stars = JSON.parse(localStorage.getItem("sonisphere-stars") || "[]");

stars.forEach(function(star) {
    showStar(star);
});


function drawConnections() {
    canvas.width = sky.clientWidth;
    canvas.height = sky.clientHeight;

    ctx.strokeStyle = "rgba(218, 211, 127, 0.4)";
    ctx.lineWidth = 1;

    ctx.beginPath();

    stars.forEach(function (point, i) {
        const x = point.x / 100 * canvas.width;
        const y = point.y / 100 * canvas.height;

        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });

    ctx.stroke();
}

