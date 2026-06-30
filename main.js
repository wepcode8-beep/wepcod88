const h1 = document.querySelector('h1');
const h3 = document.querySelector('h3');
let currentPlayer = 'X';
let board = ['', '', '', '', '', '', '', '', '', ''];
let gameOver = false;

function updateStatus(message) {
    h1.textContent = currentPlayer;
    h3.textContent = message;
}

function checkWinner() {
    const lines = [
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 9],
        [1, 4, 7],
        [2, 5, 8],
        [3, 6, 9],
        [1, 5, 9],
        [3, 5, 7]
    ];

    for (const [a, b, c] of lines) {
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            return { winner: board[a], line: [a, b, c] };
        }
    }
    return null;
}

function resetGame() {
    board = ['', '', '', '', '', '', '', '', '', ''];
    gameOver = false;
    currentPlayer = 'X';
    updateStatus('Turn: X');

    for (let i = 1; i <= 9; i++) {
        const cell = document.getElementById('one' + i);
        if (cell) {
            cell.innerHTML = '';
            cell.classList.remove('win');
        }
    }
}

function highlightWin(line) {
    line.forEach(index => {
        const cell = document.getElementById('one' + index);
        if (cell) {
            cell.classList.add('win');
        }
    });
}

function playXWinSound() {
    const winSound = document.getElementById('xWinSound');
    if (winSound) {
        winSound.currentTime = 0;
        winSound.play().catch(() => {
            // قد يتم منع التشغيل التلقائي في بعض المتصفحات
        });
    }
}

function playOWinSound() {
    const winSound = document.getElementById('oWinSound');
    if (winSound) {
        winSound.currentTime = 0;
        winSound.play().catch(() => {
            // قد يتم منع التشغيل التلقائي في بعض المتصفحات
        });
    }
}

function rwe(id) {
    if (gameOver) {
        return;
    }

    const cell = document.getElementById(id);
    if (!cell || cell.innerHTML !== '') {
        return;
    }

    cell.innerHTML = currentPlayer;
    const index = Number(id.replace('one', ''));
    board[index] = currentPlayer;

    const result = checkWinner();
    if (result) {
        h3.textContent = `${result.winner} wins!`;
        highlightWin(result.line);
        if (result.winner === 'X') {
            playXWinSound();
        } else if (result.winner === 'O') {
            playOWinSound();
        }
        gameOver = true;
        return;
    }

    if (board.slice(1).every(value => value !== '')) {
        h3.textContent = 'Draw! Restarting...';
        gameOver = true;
        setTimeout(() => {
            resetGame();
        }, 1000);
        return;
    }

    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    updateStatus(`Turn: ${currentPlayer}`);
}

function toggleLogoText() {
    const logoContainer = document.querySelector('.logo-container');
    if (logoContainer) {
        logoContainer.classList.toggle('show-text');
    }
}

function startGame() {
    const startScreen = document.getElementById('startScreen');
    const gameScreen = document.getElementById('gameScreen');
    if (startScreen && gameScreen) {
        startScreen.style.display = 'none';
        gameScreen.style.display = 'block';
    }
}

function translateToArabic() {
    const introText = document.getElementById('introText');
    if (introText) {
        introText.textContent = 'مطور اللعبة من قناة ويب كود';
    }
}

resetGame();
