 document.addEventListener('DOMContentLoaded', function () {
    const dino = document.getElementById('dino');
    const gameContainer = document.getElementById('game-container');
    const scoreElement = document.getElementById('score');
    const gameOverElement = document.getElementById('game-over');

    let isJumping = false;
    let isGameOver = false;
    let gravity = -1.4;
    let velocity = 0;
    let position = 0;
    let score = 0;
    let gameSpeed = 5;


    // Jump function
    function jump() {
        if (!isJumping && !isGameOver) {
            isJumping = true;
            velocity = 20;
        }
    }

    // Game loop
    function gameLoop() {
        if (isGameOver) return;

        // Update dino position
        velocity += gravity;
        position += velocity;

        if (position <= 0) {
            position = 0;
            velocity = 0;
            isJumping = false;
        }

        dino.style.bottom = position + 'px';

        // Update score
        score++;
        scoreElement.textContent = 'Score: ' + Math.floor(score / 10);

        // Increase game speed over time
        if (score % 500 === 0) {
            gameSpeed += 0.5;
        }

        requestAnimationFrame(gameLoop);
    }

    // Create cactus
    function createCactus() {
        if (isGameOver) return;

        const cactus = document.createElement('div');
        cactus.classList.add('cactus');
        cactus.style.right = '0px';
        gameContainer.appendChild(cactus);

        let cactusPosition = 0;

        // Move cactus
        function moveCactus() {
            if (isGameOver) {
                cactus.remove();
                return;
            }

            cactusPosition += gameSpeed;
            cactus.style.right = cactusPosition + 'px';

            // Check collision using AABB
            const dinoRect = dino.getBoundingClientRect();
            const cactusRect = cactus.getBoundingClientRect();

            if (
                dinoRect.right > cactusRect.left &&
                dinoRect.left < cactusRect.right &&
                dinoRect.bottom > cactusRect.top &&
                dinoRect.top < cactusRect.bottom
            ) {
                gameOver();
            }

            // Remove cactus when it goes off screen
            if (cactusPosition > gameContainer.offsetWidth) {
                cactus.remove();
            } else {
                requestAnimationFrame(moveCactus);
            }
        }

        moveCactus();

        // Random interval for next cactus
        const randomTime = Math.random() * 2000 + 1000;
        setTimeout(createCactus, randomTime);
    }

    // Game over function
    function gameOver() {
        isGameOver = true;
        gameOverElement.style.display = 'block';
    }

    // Restart game
    function restartGame() {
        isGameOver = false;
        score = 0;
        position = 0;
        velocity = 0;
        gameSpeed = 5;
        gameOverElement.style.display = 'none';

        // Remove all cacti
        const cacti = document.querySelectorAll('.cactus');
        cacti.forEach(cactus => cactus.remove());

        // Restart game loop
        gameLoop();

        // Start creating cacti again
        setTimeout(createCactus, 1000);
    }

    // Event listeners
    document.addEventListener('keydown', function (event) {
        if (event.code === 'Space') {
            if (isGameOver) {
                restartGame();
            } else {
                jump();
            }
        }
    });

    // Touch support for mobile
    document.addEventListener('touchstart', function () {
        if (isGameOver) {
            restartGame();
        } else {
            jump();
        }
    });

    // Start the game
    gameLoop();
    setTimeout(createCactus, 1000);
});
