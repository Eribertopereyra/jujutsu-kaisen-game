document.addEventListener('DOMContentLoaded', () => {
    // --- ELEMENTOS DEL DOM ---
    const difficultySelector = document.getElementById('difficulty-selector');
    const gameContainer = document.getElementById('game-container');
    const gameBoard = document.getElementById('game-board');
    const timeDisplay = document.getElementById('time-remaining');
    const resultModal = document.getElementById('result-modal');
    const resultText = document.getElementById('result-text');
    const resultImage = document.getElementById('result-image');
    const retryButton = document.getElementById('retry-button');
    const homeButton = document.getElementById('home-button');
    const difficultyButtons = document.querySelectorAll('.selector-container button');

    // --- IMÁGENES ---
    // ¡AQUÍ ESTÁ TU LISTA COMPLETA Y CORRECTA DE 16 IMÁGENES!
    const ALL_IMAGES = [
        '2f218681cf5e1b798a6664a039844b96.png',
        'capcom-logo-png_seeklogo-25870.png',
        'Enigma-Simulator.png',
        'images.png',
        'joker-logo-01.png',
        'kv.png',
        'KZESzgF91cP3KEAR29JhCFmX0zxsPgY1sYhv7XCtiW0.png',
        'png-transparent-south-korea-blu-ray-disc-dvd-action-film-dvd-album-poster-film-poster.png',
        'xl_john-wick-chapter-4-movie-poster_12a797f6.png',
        '01_xednbbu.png',
        '1366_2000.png',
        '668345f8020ab514c43cc78e.png',
        'Demon Slayer - Viajar Leyendo.png',
        'en_r_196_11.png',
        'png-clipart-kakashi-hatake-rock-lee-pain-naruto-youtube-naruto-manga-cartoon.png',
        'hd-sukuna-jujutsu-kaisen-anime-png-704081694682953k7zel2aikn.png'
    ];

    // --- CONFIGURACIÓN DE NIVELES ---
    const LEVELS = {
        facil: { pairs: 4, time: 90, cols: 4 },
        intermedio: { pairs: 8, time: 70, cols: 4 },
        dificil: { pairs: 12, time: 60, cols: 6 },
        experto: { pairs: 16, time: 80, cols: 8 }
    };

    // --- ESTADO DEL JUEGO ---
    let firstCard, secondCard;
    let hasFlippedCard = false;
    let lockBoard = false;
    let timer;
    let timeLeft;
    let matchedPairs;
    let totalPairs;
    let currentLevel; 

    // --- LÓGICA DEL JUEGO ---
    function generateCards(level) {
        gameBoard.innerHTML = '';
        const config = LEVELS[level];
        totalPairs = config.pairs;
        gameBoard.style.gridTemplateColumns = `repeat(${config.cols}, 1fr)`;
        const gameImages = ALL_IMAGES.slice(0, totalPairs);
        const shuffledCards = [...gameImages, ...gameImages].sort(() => 0.5 - Math.random());
        shuffledCards.forEach(image => {
            const cardElement = document.createElement('div');
            cardElement.classList.add('card');
            cardElement.dataset.character = image;
            cardElement.innerHTML = `<div class="front-face"><img src="imag/${image}" alt="Imagen de la carta"></div><div class="back-face"></div>`;
            cardElement.addEventListener('click', flipCard);
            gameBoard.appendChild(cardElement);
        });
    }

    function flipCard() {
        if (lockBoard || this === firstCard || this.classList.contains('matched')) return;
        this.classList.add('flip');
        if (!hasFlippedCard) {
            hasFlippedCard = true;
            firstCard = this;
        } else {
            secondCard = this;
            checkForMatch();
        }
    }

    function checkForMatch() {
        lockBoard = true;
        const isMatch = firstCard.dataset.character === secondCard.dataset.character;
        isMatch ? disableCards() : unflipCards();
    }

    function disableCards() {
        firstCard.removeEventListener('click', flipCard);
        secondCard.removeEventListener('click', flipCard);
        firstCard.classList.add('matched');
        secondCard.classList.add('matched');
        matchedPairs++;
        if (matchedPairs === totalPairs) {
            winGame();
        }
        resetBoard();
    }

    function unflipCards() {
        setTimeout(() => {
            firstCard.classList.remove('flip');
            secondCard.classList.remove('flip');
            resetBoard();
        }, 1200);
    }

    function resetBoard() {
        [hasFlippedCard, lockBoard] = [false, false];
        [firstCard, secondCard] = [null, null];
    }
    
    function startTimer(duration) {
        timeLeft = duration;
        timeDisplay.textContent = timeLeft;
        timer = setInterval(() => {
            timeLeft--;
            timeDisplay.textContent = timeLeft;
            if (timeLeft <= 0) {
                loseGame();
            }
        }, 1000);
    }

    function winGame() {
        clearInterval(timer);
        setTimeout(() => showResult(true), 500);
    }

    function loseGame() {
        clearInterval(timer);
        showResult(false);
    }

    function showResult(isWin) {
        if (isWin) {
            resultText.textContent = '¡Felicitaciones!';
            resultText.className = 'win-text';
            resultImage.src = 'imag/ganaste.gif';
        } else {
            resultText.textContent = '¡Perdiste!';
            resultText.className = 'lose-text';
            resultImage.src = 'imag/perdiste.gif';
        }
        resultModal.classList.remove('hidden');
    }

    function startGame(level) {
        currentLevel = level;
        difficultySelector.classList.add('hidden');
        gameContainer.classList.remove('hidden');
        matchedPairs = 0;
        resetBoard();
        if (timer) clearInterval(timer);
        generateCards(level);
        startTimer(LEVELS[level].time);
    }
    
    function resetGame() {
        resultModal.classList.add('hidden');
        gameContainer.classList.add('hidden');
        difficultySelector.classList.remove('hidden');
    }

    // --- EVENT LISTENERS ---
    difficultyButtons.forEach(button => {
        button.addEventListener('click', () => {
            const level = button.dataset.level;
            startGame(level);
        });
    });

    retryButton.addEventListener('click', () => {
        resultModal.classList.add('hidden');

        startGame(currentLevel);
    });

    homeButton.addEventListener('click', resetGame);
});