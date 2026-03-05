/**
 * Cyberpunk Snake Game
 * Features: Grid-based movement, Neon visuals, Responsive resizing, Wall wrapping.
 */

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score-value');
const gameOverElement = document.getElementById('game-over');
const restartBtn = document.getElementById('restart-btn');

// Login Elements
const loginOverlay = document.getElementById('login-overlay');
const gameContainer = document.getElementById('game-container');
const loginBtn = document.getElementById('login-btn');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const authError = document.getElementById('auth-error');

// Constants
const GRID_SIZE = 20;
const INITIAL_SNAKE_LENGTH = 5;
const COLORS = {
    snake: '#39ff14',
    food: '#ff003c',
    grid: '#1a0033'
};

// Game State
let gameState = {
    snake: [],
    dx: GRID_SIZE,
    dy: 0,
    food: { x: 0, y: 0 },
    score: 0,
    speed: 100, // ms
    lastRenderTime: 0,
    isGameOver: false,
    nextDirection: { dx: GRID_SIZE, dy: 0 },
    isAuthenticated: false
};

/**
 * Handle Authentication
 */
function handleLogin() {
    const user = usernameInput.value.trim();
    const pass = passwordInput.value.trim();

    if (user === 'admin' && pass === 'admin') {
        gameState.isAuthenticated = true;
        loginOverlay.classList.add('hidden');
        gameContainer.classList.remove('hidden');
        init();
    } else {
        authError.classList.remove('hidden');
        passwordInput.value = '';
        usernameInput.focus();
    }
}

// Setup Login Listeners
loginBtn.addEventListener('click', handleLogin);
passwordInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleLogin();
});
usernameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') passwordInput.focus();
});

/**
 * Initialize the game
 */
function init() {
    if (!gameState.isAuthenticated) return;
    resizeCanvas();
    resetGame();
    setupInput();

    restartBtn.addEventListener('click', () => {
        resetGame();
        requestAnimationFrame(gameLoop);
    });

    requestAnimationFrame(gameLoop);
}

/**
 * Handle window resizing
 */
function resizeCanvas() {
    const width = window.innerWidth * 0.8;
    const height = window.innerHeight * 0.8;

    canvas.width = Math.floor(width / GRID_SIZE) * GRID_SIZE;
    canvas.height = Math.floor(height / GRID_SIZE) * GRID_SIZE;
}

/**
 * Reset game state to start a new game
 */
function resetGame() {
    const centerX = Math.floor(canvas.width / 2 / GRID_SIZE) * GRID_SIZE;
    const centerY = Math.floor(canvas.height / 2 / GRID_SIZE) * GRID_SIZE;

    gameState.snake = [];
    for (let i = 0; i < INITIAL_SNAKE_LENGTH; i++) {
        gameState.snake.push({ x: centerX - i * GRID_SIZE, y: centerY });
    }

    gameState.dx = GRID_SIZE;
    gameState.dy = 0;
    gameState.nextDirection = { dx: GRID_SIZE, dy: 0 };
    gameState.score = 0;
    gameState.speed = 100;
    gameState.isGameOver = false;

    gameOverElement.classList.add('hidden');
    updateScoreUI();
    spawnFood();
}

/**
 * Spawn food at random grid position
 */
function spawnFood() {
    const cols = canvas.width / GRID_SIZE;
    const rows = canvas.height / GRID_SIZE;

    gameState.food = {
        x: Math.floor(Math.random() * cols) * GRID_SIZE,
        y: Math.floor(Math.random() * rows) * GRID_SIZE
    };

    const foodOnSnake = gameState.snake.some(segment => segment.x === gameState.food.x && segment.y === gameState.food.y);
    if (foodOnSnake) {
        spawnFood();
    }
}

/**
 * Handle keyboard input
 */
function setupInput() {
    document.addEventListener('keydown', (e) => {
        if (gameState.isGameOver) return;

        const { dx, dy } = gameState;

        switch (e.key) {
            case 'ArrowUp':
                if (dy === 0) gameState.nextDirection = { dx: 0, dy: -GRID_SIZE };
                break;
            case 'ArrowDown':
                if (dy === 0) gameState.nextDirection = { dx: 0, dy: GRID_SIZE };
                break;
            case 'ArrowLeft':
                if (dx === 0) gameState.nextDirection = { dx: -GRID_SIZE, dy: 0 };
                break;
            case 'ArrowRight':
                if (dx === 0) gameState.nextDirection = { dx: GRID_SIZE, dy: 0 };
                break;
        }
    });
}

/**
 * Main game loop
 */
function gameLoop(currentTime) {
    if (gameState.isGameOver) return;

    requestAnimationFrame(gameLoop);

    const secondsSinceLastRender = (currentTime - gameState.lastRenderTime);
    if (secondsSinceLastRender < gameState.speed) return;

    gameState.lastRenderTime = currentTime;

    update();
    draw();
}

/**
 * Update game logic
 */
function update() {
    gameState.dx = gameState.nextDirection.dx;
    gameState.dy = gameState.nextDirection.dy;

    const head = {
        x: gameState.snake[0].x + gameState.dx,
        y: gameState.snake[0].y + gameState.dy
    };

    // Death on Wall Collision
    if (head.x < 0 || head.x >= canvas.width || head.y < 0 || head.y >= canvas.height) {
        gameOver();
        return;
    }

    // Death on Self-Collision
    if (gameState.snake.some(segment => segment.x === head.x && segment.y === head.y)) {
        gameOver();
        return;
    }

    gameState.snake.unshift(head);

    if (head.x === gameState.food.x && head.y === gameState.food.y) {
        gameState.score += 10;
        updateScoreUI();
        spawnFood();
        if (gameState.speed > 50) gameState.speed -= 2;
    } else {
        gameState.snake.pop();
    }
}

/**
 * Handle Game Over
 */
function gameOver() {
    gameState.isGameOver = true;
    shakeCanvas();
    gameOverElement.classList.remove('hidden');
}

/**
 * Trigger screen shake effect
 */
function shakeCanvas() {
    canvas.classList.add('shake');
    setTimeout(() => {
        canvas.classList.remove('shake');
    }, 400);
}

/**
 * Draw game graphics
 */
function draw() {
    ctx.fillStyle = '#0d0221';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw Grid
    ctx.strokeStyle = COLORS.grid;
    ctx.lineWidth = 1;
    for (let x = 0; x <= canvas.width; x += GRID_SIZE) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
    }
    for (let y = 0; y <= canvas.height; y += GRID_SIZE) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
    }

    // Draw Food
    ctx.shadowBlur = 15;
    ctx.shadowColor = COLORS.food;
    ctx.fillStyle = COLORS.food;
    ctx.fillRect(gameState.food.x + 2, gameState.food.y + 2, GRID_SIZE - 4, GRID_SIZE - 4);

    // Draw Snake
    ctx.shadowBlur = 10;
    ctx.shadowColor = COLORS.snake;
    ctx.fillStyle = COLORS.snake;
    gameState.snake.forEach(segment => {
        ctx.fillRect(segment.x + 2, segment.y + 2, GRID_SIZE - 4, GRID_SIZE - 4);
    });

    ctx.shadowBlur = 0;
}

function updateScoreUI() {
    scoreElement.textContent = gameState.score.toString().padStart(4, '0');
}

window.addEventListener('resize', resizeCanvas);
