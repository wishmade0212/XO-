const boardElement = document.getElementById('board');
const statusElement = document.getElementById('status');
const scoreXElement = document.getElementById('score-x');
const scoreOElement = document.getElementById('score-o');
const scoreDrawElement = document.getElementById('score-draw');
const newRoundButton = document.getElementById('new-round-btn');
const resetAllButton = document.getElementById('reset-all-btn');
const resultModal = document.getElementById('result-modal');
const resultMessage = document.getElementById('result-message');
const modalNextButton = document.getElementById('modal-next-btn');
const scoreXCard = document.querySelector('.score.x');
const scoreOCard = document.querySelector('.score.o');

const cells = Array.from(document.querySelectorAll('.cell'));
const winningLines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

let boardState = Array(9).fill('');
let activePlayer = 'X';
let gameEnded = false;

const score = {
  X: 0,
  O: 0,
  draw: 0,
};

function updateStatus(message) {
  statusElement.textContent = message;
}

function updateActiveScoreCard() {
  scoreXCard.classList.remove('active');
  scoreOCard.classList.remove('active');

  if (gameEnded) {
    return;
  }

  if (activePlayer === 'X') {
    scoreXCard.classList.add('active');
  } else {
    scoreOCard.classList.add('active');
  }
}

function showResultModal(message) {
  resultMessage.textContent = message;
  resultModal.classList.add('show');
  resultModal.setAttribute('aria-hidden', 'false');
}

function hideResultModal() {
  resultModal.classList.remove('show');
  resultModal.setAttribute('aria-hidden', 'true');
}

function renderScores() {
  scoreXElement.textContent = score.X;
  scoreOElement.textContent = score.O;
  scoreDrawElement.textContent = score.draw;
}

function setCell(index, player) {
  boardState[index] = player;
  const cell = cells[index];
  cell.textContent = player;
  cell.disabled = true;
  cell.classList.add(player === 'X' ? 'x-mark' : 'o-mark');
}

function findWinnerLine(player) {
  return winningLines.find((line) => line.every((index) => boardState[index] === player));
}

function highlightWinner(line) {
  line.forEach((index) => cells[index].classList.add('win'));
}

function disableAllCells() {
  cells.forEach((cell) => {
    cell.disabled = true;
  });
}

function handleMove(index) {
  if (gameEnded || boardState[index]) {
    return;
  }

  setCell(index, activePlayer);

  const winnerLine = findWinnerLine(activePlayer);
  if (winnerLine) {
    highlightWinner(winnerLine);
    gameEnded = true;
    score[activePlayer] += 1;
    renderScores();
    const message = `Player ${activePlayer} wins!`;
    updateStatus(message);
    disableAllCells();
    showResultModal(message);
    updateActiveScoreCard();
    return;
  }

  if (boardState.every((cell) => cell !== '')) {
    gameEnded = true;
    score.draw += 1;
    renderScores();
    const message = 'Draw! No winner this round.';
    updateStatus(message);
    showResultModal(message);
    updateActiveScoreCard();
    return;
  }

  activePlayer = activePlayer === 'X' ? 'O' : 'X';
  updateStatus(`Player ${activePlayer} turn`);
  updateActiveScoreCard();
}

function resetBoard() {
  boardState = Array(9).fill('');
  activePlayer = 'X';
  gameEnded = false;
  hideResultModal();

  cells.forEach((cell) => {
    cell.textContent = '';
    cell.disabled = false;
    cell.classList.remove('x-mark', 'o-mark', 'win');
  });

  updateStatus('Player X turn');
  updateActiveScoreCard();
}

function resetAll() {
  score.X = 0;
  score.O = 0;
  score.draw = 0;
  renderScores();
  resetBoard();
}

boardElement.addEventListener('click', (event) => {
  const target = event.target;
  if (!(target instanceof HTMLButtonElement)) {
    return;
  }

  const index = Number(target.dataset.index);
  if (Number.isNaN(index)) {
    return;
  }

  handleMove(index);
});

newRoundButton.addEventListener('click', resetBoard);
resetAllButton.addEventListener('click', resetAll);
modalNextButton.addEventListener('click', resetBoard);

renderScores();
resetBoard();
