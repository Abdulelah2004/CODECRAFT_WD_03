const board = document.getElementById("board");
const statusText = document.getElementById("status");
let currentPlayer = "X"; // Human starts
let gameState = ["", "", "", "", "", "", "", "", ""];
let isGameActive = true;

const winningConditions = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

// Create the board
function createBoard() {
  gameState.fill("");
  board.innerHTML = "";
  for (let i = 0; i < 9; i++) {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    cell.dataset.index = i;
    cell.addEventListener("click", handleCellClick);
    board.appendChild(cell);
  }
}
createBoard();

function handleCellClick(event) {
  const index = event.target.dataset.index;
  if (gameState[index] !== "" || !isGameActive || currentPlayer !== "X") return;

  makeMove(index, "X");

  if (isGameActive) {
    setTimeout(computerMove, 500); // small delay for realism
  }
}

function makeMove(index, player) {
  gameState[index] = player;
  board.children[index].textContent = player;

  if (checkWinner(player)) {
    statusText.textContent = `Player ${player} wins! 🎉`;
    isGameActive = false;
    return;
  }

  if (!gameState.includes("")) {
    statusText.textContent = "It's a draw! 🤝";
    isGameActive = false;
    return;
  }

  currentPlayer = player === "X" ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer}'s turn`;
}

function computerMove() {
  let emptyCells = gameState.map((val, i) => (val === "" ? i : null)).filter(v => v !== null);
  if (emptyCells.length === 0) return;

  // Pick random empty cell
  let randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  makeMove(randomIndex, "O");
}

function checkWinner(player) {
  return winningConditions.some(condition => {
    const [a, b, c] = condition;
    return (
      gameState[a] === player &&
      gameState[b] === player &&
      gameState[c] === player
    );
  });
}

function resetGame() {
  currentPlayer = "X";
  isGameActive = true;
  statusText.textContent = `Player X's turn`;
  createBoard();
}
