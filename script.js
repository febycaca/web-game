let score = 0;
let timeLeft = 15;
let gameInterval;
let isPlaying = false;

const target = document.getElementById('target');
const scoreDisplay = document.getElementById('score');
const timeDisplay = document.getElementById('time');
const gameArea = document.getElementById('game-area');
const startBtn = document.getElementById('start-btn');

function moveTarget() {
    const maxX = gameArea.clientWidth - 40;
    const maxY = gameArea.clientHeight - 40;
    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    target.style.left = randomX + 'px';
    target.style.top = randomY + 'px';
}

target.addEventListener('click', () => {
    if (!isPlaying) return;
    score++;
    scoreDisplay.textContent = score;
    moveTarget();
});

function startGame() {
    if (isPlaying) return;
    isPlaying = true;
    score = 0;
    timeLeft = 15;
    scoreDisplay.textContent = score;
    timeDisplay.textContent = timeLeft;
    startBtn.disabled = true;
    startBtn.textContent = 'Sedang Bermain...';
    
    target.style.display = 'block';
    moveTarget();

    gameInterval = setInterval(() => {
        timeLeft--;
        timeDisplay.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(gameInterval);
            isPlaying = false;
            target.style.display = 'none';
            startBtn.disabled = false;
            startBtn.textContent = 'Main Lagi';
            alert('Waktu habis! Skor akhir kamu: ' + score);
        }
    }, 1000);
}