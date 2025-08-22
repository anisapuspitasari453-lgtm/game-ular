const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const startButton = document.getElementById('startButton');
const stopButton = document.getElementById('stopButton');
const scoreDisplay = document.getElementById('score');

const gridSize = 20;
let snake = [{ x: 10, y: 10 }];
let food = {};
let score = 0;
let direction = 'right';
let isRunning = false;
let gameInterval;

function createFood() {
    food = {
        x: Math.floor(Math.random() * (canvas.width / gridSize)),
        y: Math.floor(Math.random() * (canvas.height / gridSize))
    };
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Menggambar ular
    ctx.fillStyle = '#4169e1'; // Warna biru
    snake.forEach(segment => {
        ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize - 1, gridSize - 1);
    });

    // Menggambar makanan (apel merah)
    ctx.fillStyle = '#ff4500';
    ctx.beginPath();
    ctx.arc(food.x * gridSize + gridSize / 2, food.y * gridSize + gridSize / 2, gridSize / 2, 0, 2 * Math.PI);
    ctx.fill();
}

function update() {
    if (!isRunning) return;

    const head = { x: snake[0].x, y: snake[0].y };

    switch (direction) {
        case 'right':
            head.x++;
            break;
        case 'left':
            head.x--;
            break;
        case 'up':
            head.y--;
            break;
        case 'down':
            head.y++;
            break;
    }

    // Deteksi tabrakan dengan dinding
    if (head.x < 0 || head.x >= canvas.width / gridSize || head.y < 0 || head.y >= canvas.height / gridSize) {
        endGame();
        return;
    }

    // Deteksi tabrakan dengan diri sendiri
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            endGame();
            return;
        }
    }

    snake.unshift(head);

    // Deteksi makan makanan
    if (head.x === food.x && head.y === food.y) {
        score++;
        scoreDisplay.textContent = score;
        createFood();
    } else {
        snake.pop();
    }

    draw();
}

function handleKeyPress(e) {
    if (!isRunning) return;

    const key = e.key;
    if (key === 'ArrowUp' && direction !== 'down') {
        direction = 'up';
    } else if (key === 'ArrowDown' && direction !== 'up') {
        direction = 'down';
    } else if (key === 'ArrowLeft' && direction !== 'right') {
        direction = 'left';
    } else if (key === 'ArrowRight' && direction !== 'left') {
        direction = 'right';
    }
}

function startGame() {
    if (isRunning) return;

    isRunning = true;
    snake = [{ x: 10, y: 10 }];
    score = 0;
    scoreDisplay.textContent = score;
    direction = 'right';
    createFood();
    draw();
    gameInterval = setInterval(update, 100);
    window.addEventListener('keydown', handleKeyPress);
}

function endGame() {
    isRunning = false;
    clearInterval(gameInterval);
    alert(`Game Over! Skor Anda: ${score}`);
    window.removeEventListener('keydown', handleKeyPress);
}

startButton.addEventListener('click', startGame);
stopButton.addEventListener('click', endGame);

// Inisialisasi awal
createFood();
draw();