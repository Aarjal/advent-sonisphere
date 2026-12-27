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
    window.addEventListener("resize", function() {
    drawConnections();
        });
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


function drawConnections(intensity = 0) {
    canvas.width = sky.clientWidth;
    canvas.height = sky.clientHeight;

    ctx.strokeStyle = `rgba(238, 130, 238, ${0.2 + intensity * 0.8})`;
    ctx.lineWidth = 1 + intensity * 2;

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

file.onchange = () => {
    if (!file.files.length) return;
    audio.src = URL.createObjectURL(file.files[0]);
};
let audioCtx;
let analyzer;
let data;
audio.onplay = () => {
    if (!audioCtx) {
        audioCtx = new AudioContext();

        const source = audioCtx.createMediaElementSource(audio);
        analyzer = audioCtx.createAnalyser();

        source.connect(analyzer);
        analyzer.connect(audioCtx.destination);

        analyzer.fftSize = 128;
        analyzer.smoothingTimeConstant = 0.4;

        data = new Uint8Array(analyzer.frequencyBinCount);
        animateStars();
    }

    audioCtx.resume();
};

function animateStars() {
    analyzer.getByteFrequencyData(data);

    const dots = document.querySelectorAll(".star");

    dots.forEach(function(dot, i) {
        const intensity = data[(i * 3) % data.length] / 255;
const scale = 1 + intensity * intensity * 8;
const glow = 5 + intensity * 40;

        dot.style.transform = `translate(-50%, -50%) scale(${scale})`;
        dot.style.textShadow = `0 0 ${glow}px violet`;
    });
    let total = 0;

    for (let i = 0; i < 16; i++) {
        total += data[i];
    }

    const intensity = total / (16 * 255);

    drawConnections(intensity);
    requestAnimationFrame(animateStars);
}