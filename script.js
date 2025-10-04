const welcomeScreen = document.getElementById('welcome-screen');
const showGameButton = document.getElementById('show-game-button');
const gameContainer = document.querySelector('.container');
const gameArea = document.getElementById('game-area');
const typingInput = document.getElementById('typing-input');
const scoreDisplay = document.getElementById('score-display');
const wordsLeftDisplay = document.getElementById('words-left-display');
const startButton = document.getElementById('start-button');
const loveLetterModal = document.getElementById('love-letter-modal');
const loveLetterText = document.getElementById('love-letter-text');
const playAgainButton = document.getElementById('play-again-button');
const heartsContainer = document.querySelector('.hearts');

const wordBank = ['kiss','hug','smile','forever','heartbeat','dream','tulip','sunshine','cuddle','faith','trust','warmth','movie night','soulmate','whisper','destiny','promise','hope','strength','courage','lucky','cherish','adore','passion','us'];

const loveLetters = [
"You're the calm in my chaos and the storm in my stillness. Both scare me and heal me, but I wouldn't choose anyone else.",
"Every day with you feels like a chapter I never want to end. Thank you for being my favorite part of the story.",
"Your love makes me stronger. Your belief in me makes me braver. With you, I know I can face anything.",
// ...add the rest of the 20 letters here
];

let score = 0;
let wordsToWin = 15;
let wordsLeft = wordsToWin;
let activeWordElement = null;
let gameInterval = null;
let fallSpeed = 1;

function init() {
    resetGame();
    showGameButton.addEventListener('click', () => {
        welcomeScreen.classList.add('fade-out');
        gameContainer.classList.remove('hidden');
    });
    startButton.addEventListener('click', startGame);
    typingInput.addEventListener('input', handleTyping);
    playAgainButton.addEventListener('click', () => {
        loveLetterModal.classList.remove('visible');
        resetGame();
        startButton.style.display = 'block';
    });
}

function resetGame() {
    score = 0; wordsLeft = wordsToWin; fallSpeed = 1;
    scoreDisplay.textContent = `Score: ${score}`;
    wordsLeftDisplay.textContent = `Words Left: ${wordsLeft}`;
    typingInput.value = '';
    typingInput.disabled = true;
    gameArea.innerHTML = '<div class="hearts"></div>';
}

function startGame() {
    startButton.style.display = 'none';
    typingInput.disabled = false;
    typingInput.focus();
    spawnWord();
    gameInterval = setInterval(updateGame, 50);
}

function spawnWord() {
    if (wordsLeft <= 0) return;
    const word = wordBank[Math.floor(Math.random()*wordBank.length)];
    const wordEl = document.createElement('div');
    wordEl.classList.add('word');
    wordEl.textContent = word;
    wordEl.style.left = Math.random() * (gameArea.clientWidth - 100) + 'px';
    wordEl.style.top = '0px';
    gameArea.appendChild(wordEl);
    activeWordElement = wordEl;
}

function handleTyping() {
    if (!activeWordElement) return;
    if (typingInput.value.trim() === activeWordElement.textContent) {
        score++;
        wordsLeft--;
        scoreDisplay.textContent = `Score: ${score}`;
        wordsLeftDisplay.textContent = `Words Left: ${wordsLeft}`;
        typingInput.value = '';
        createHeart();
        activeWordElement.remove();
        activeWordElement = null;
        if (wordsLeft <= 0) {
            endGame();
        } else {
            spawnWord();
        }
    }
}

function updateGame() {
    if (!activeWordElement) return;
    let top = parseFloat(activeWordElement.style.top);
    top += fallSpeed;
    activeWordElement.style.top = top + 'px';
    if (top > gameArea.clientHeight - 30) {
        wordsLeft--;
        wordsLeftDisplay.textContent = `Words Left: ${wordsLeft}`;
        activeWordElement.remove();
        activeWordElement = null;
        typingInput.value = '';
        if (wordsLeft <= 0) endGame();
        else spawnWord();
    }
}

function endGame() {
    clearInterval(gameInterval);
    typingInput.disabled = true;
    const letter = loveLetters[Math.floor(Math.random()*loveLetters.length)];
    loveLetterText.textContent = letter;
    loveLetterModal.classList.add('visible');
}

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.style.left = Math.random()*gameArea.clientWidth + 'px';
    heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
}

init();
