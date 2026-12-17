const gameArea = document.getElementById("gameArea");
const playerCar = document.getElementById("playerCar");
const scoreDisplay = document.getElementById("score");
const highScoreDisplay = document.getElementById("highScore");
const gameMessage = document.getElementById("gameMessage");
const startBtn = document.getElementById("startBtn");

let playerX = 145;
let score = 0;
let highScore = Number(localStorage.getItem("carRacingHighScore")) || 0;

highScoreDisplay.textContent = highScore;
let gameRunning = false;
let enemyCars = [];
let gameLoop;
let enemyTimer;
let roadOffset = 0;

const roadWidth = 350;
const carWidth = 45;

function movePlayer(direction) {
    if (!gameRunning) return;

    playerX += direction * 25;

    playerX = Math.max(
        0,
        Math.min(roadWidth - carWidth, playerX)
    );

    playerCar.style.left = playerX + "px";
}

document.addEventListener("keydown", function(event) {
    if (event.key === "ArrowLeft") {
        event.preventDefault();
        movePlayer(-1);
    }

    if (event.key === "ArrowRight") {
        event.preventDefault();
        movePlayer(1);
    }
});

function createEnemy() {
    if (!gameRunning) return;

    const enemy = document.createElement("div");

    enemy.className = "enemy-car";

    const enemyX = Math.floor(Math.random() * 300);

    enemy.style.left = enemyX + "px";
    enemy.style.top = "-90px";

    gameArea.appendChild(enemy);

    enemyCars.push({
        element: enemy,
        x: enemyX,
        y: -90
    });
}

function checkCollision(enemy) {
    const playerY = 400;

    const highScoreDisplay =
    document.getElementById("highScore");

let highScore =
    Number(localStorage.getItem("carRacingHighScore")) || 0;

highScoreDisplay.textContent = highScore;

    return (
        playerX < enemy.x + carWidth &&
        playerX + carWidth > enemy.x &&
        playerY < enemy.y + 80 &&
        playerY + 80 > enemy.y
    );
}

function updateGame() {
    if (!gameRunning) return;

    roadOffset += 5;

    gameArea.style.backgroundPositionY = roadOffset + "px";

    for (let i = enemyCars.length - 1; i >= 0; i--) {
        const enemy = enemyCars[i];

        enemy.y += 5;
        enemy.element.style.top = enemy.y + "px";

        if (checkCollision(enemy)) {
            endGame();
            return;
        }

        if (enemy.y > 510) {
            enemy.element.remove();
            enemyCars.splice(i, 1);

            score += 10;
            scoreDisplay.textContent = score;

            

playSound(650, 0.12);

if (score > highScore) {
    highScore = score;

    localStorage.setItem(
        "carRacingHighScore",
        highScore
    );

    highScoreDisplay.textContent = highScore;
}
        }
    }
}

function startGame() {
    if (gameRunning) return;
    startMusic();

    enemyCars.forEach(enemy => enemy.element.remove());
    enemyCars = [];

    playerX = 145;
    score = 0;
    roadOffset = 0;

    playerCar.style.left = playerX + "px";
    scoreDisplay.textContent = score;

    gameMessage.style.display = "none";
    gameRunning = true;

    gameLoop = setInterval(updateGame, 20);
    enemyTimer = setInterval(createEnemy, 1500);
}

function endGame() {
    gameRunning = false;
    stopMusic();
playSound(120, 0.5);

    clearInterval(gameLoop);
    clearInterval(enemyTimer);

    gameMessage.innerHTML = `
        <h2>💥 GAME OVER!</h2>
        <h3>Your Score: ${score}</h3>
        <button onclick="startGame()">RESTART GAME</button>
    `;

    gameMessage.style.display = "flex";
}

startBtn.addEventListener("click", startGame);

const leftBtn = document.getElementById("leftBtn");
const rightBtn = document.getElementById("rightBtn");

leftBtn.addEventListener("click", () => {
    movePlayer(-1);
});

rightBtn.addEventListener("click", () => {
    movePlayer(1);
});

// Racing Game Sound System

const AudioContextClass =
    window.AudioContext || window.webkitAudioContext;

const audioCtx = new AudioContextClass();

let musicTimer = null;
let musicIndex = 0;

function playSound(frequency, duration = 0.15) {
    if (audioCtx.state === "suspended") {
        audioCtx.resume();
    }

    const oscillator = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = frequency;

    gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(
        0.001,
        audioCtx.currentTime + duration
    );

    oscillator.connect(gain);
    gain.connect(audioCtx.destination);

    oscillator.start();
    oscillator.stop(audioCtx.currentTime + duration);
}

// Original background melody
function startMusic() {
    stopMusic();

    const notes = [
        262, 330, 392, 330,
        294, 349, 440, 349
    ];

    musicIndex = 0;

    musicTimer = setInterval(() => {
        playSound(notes[musicIndex], 0.22);
        musicIndex = (musicIndex + 1) % notes.length;
    }, 300);
}

function stopMusic() {
    if (musicTimer !== null) {
        clearInterval(musicTimer);
        musicTimer = null;
    }
}