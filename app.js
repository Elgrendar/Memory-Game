'use strict';

// Animales del juego: cada uno aparece dos veces en el tablero.
const ANIMALS = ['elefante', 'gato', 'mariposa', 'pajaro', 'vaca', 'cebra'];
// Nombre que leen los lectores de pantalla al levantar cada carta
const LABELS = { elefante: 'elefante', gato: 'gato', mariposa: 'mariposa', pajaro: 'pájaro', vaca: 'vaca', cebra: 'cebra' };
const BACK_IMAGE = 'images/Fondo.svg';
const WAIT_MS = 800; // tiempo que se ven dos cartas distintas antes de taparlas

const board = document.getElementById('board');
const movesEl = document.getElementById('moves');
const pairsEl = document.getElementById('pairs');
const totalPairsEl = document.getElementById('total-pairs');
const timeEl = document.getElementById('time');
const messageEl = document.getElementById('message');
const restartBtn = document.getElementById('restart');

// Estado de la partida
let cards = [];       // nombres de las cartas en el orden del tablero
let flipped = [];     // botones levantados en este turno (0, 1 o 2)
let locked = false;   // true mientras se comparan dos cartas
let moves = 0;
let pairs = 0;
let seconds = 0;
let timerId = null;
let hideTimeoutId = null; // espera antes de tapar dos cartas distintas

// Barajado de Fisher-Yates: cada orden posible tiene la misma probabilidad.
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function formatTime(totalSeconds) {
  const min = Math.floor(totalSeconds / 60);
  const sec = String(totalSeconds % 60).padStart(2, '0');
  return `${min}:${sec}`;
}

function startTimer() {
  if (timerId !== null) return;
  timerId = setInterval(() => {
    seconds++;
    timeEl.textContent = formatTime(seconds);
  }, 1000);
}

function stopTimer() {
  clearInterval(timerId);
  timerId = null;
}

function showMessage(text, type = '') {
  messageEl.textContent = text;
  messageEl.className = `message ${type}`.trim();
}

function updateStats() {
  movesEl.textContent = moves;
  pairsEl.textContent = pairs;
}

function createCard(index) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'card';
  button.dataset.index = index;
  button.setAttribute('aria-label', `Carta ${index + 1}, boca abajo`);

  const img = document.createElement('img');
  img.src = BACK_IMAGE;
  img.alt = '';
  button.append(img);

  button.addEventListener('click', () => flipCard(button));
  return button;
}

function showFace(button) {
  const name = cards[button.dataset.index];
  button.querySelector('img').src = `images/${name}.svg`;
  button.classList.add('flipped');
  button.setAttribute('aria-label', `Carta ${Number(button.dataset.index) + 1}: ${LABELS[name]}`);
}

function hideFace(button) {
  button.querySelector('img').src = BACK_IMAGE;
  button.classList.remove('flipped');
  button.setAttribute('aria-label', `Carta ${Number(button.dataset.index) + 1}, boca abajo`);
}

function flipCard(button) {
  // Ignora clics mientras se comparan cartas, en la misma carta o en parejas ya hechas
  if (locked || flipped.includes(button) || button.disabled) return;

  startTimer();
  showFace(button);
  flipped.push(button);

  if (flipped.length === 2) {
    moves++;
    updateStats();
    checkForMatch();
  }
}

function checkForMatch() {
  const [first, second] = flipped;
  const isMatch = cards[first.dataset.index] === cards[second.dataset.index];

  if (isMatch) {
    for (const card of flipped) {
      card.classList.add('matched');
      card.disabled = true;
    }
    flipped = [];
    pairs++;
    updateStats();

    if (pairs === ANIMALS.length) {
      stopTimer();
      showMessage(`¡Enhorabuena! Has encontrado todas las parejas en ${moves} movimientos y ${formatTime(seconds)}.`, 'win');
    } else {
      showMessage('¡Pareja encontrada!');
    }
    return;
  }

  showMessage('No son iguales. Inténtalo otra vez.', 'error');
  locked = true;
  hideTimeoutId = setTimeout(() => {
    flipped.forEach(hideFace);
    flipped = [];
    locked = false;
  }, WAIT_MS);
}

function newGame() {
  stopTimer();
  clearTimeout(hideTimeoutId);
  cards = shuffle([...ANIMALS, ...ANIMALS]);
  flipped = [];
  locked = false;
  moves = 0;
  pairs = 0;
  seconds = 0;

  totalPairsEl.textContent = ANIMALS.length;
  timeEl.textContent = formatTime(0);
  updateStats();
  showMessage('Encuentra las parejas de animales.');

  board.replaceChildren(...cards.map((_, index) => createCard(index)));
}

restartBtn.addEventListener('click', newGame);
newGame();
