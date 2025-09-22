const boardDiv = document.getElementById('board');
const endMessage = document.getElementById('endMessage');
const replayBtn = document.getElementById('replay');
const popSound = new Audio("assets/sounds/pop-sound.mp3");
const roundElem = document.getElementById('round');
const scoreXElem = document.getElementById('scoreX');
const scoreOElem = document.getElementById('scoreO');
const selectGame = document.querySelector('select');
const vsComputerCheckbox = document.getElementById('vsComputer');
const isP4 = window.location.pathname.includes("puissance4.html");
const isMorpion = !isP4;
let board = [];
let currentPlayer = "X";
let gameOver = false;
let round = 1;
let scoreX = 0;
let scoreO = 0;

selectGame.addEventListener("change", (e) => {
  const selectedValue = e.target.value;
  if (selectedValue) {
    window.location.assign(selectedValue);
  }
});

//initialisation du tableau selon le choix
if (isP4) {
  board = [
    ["", "", "", "", "", "", ""],
    ["", "", "", "", "", "", ""],
    ["", "", "", "", "", "", ""],
    ["", "", "", "", "", "", ""],
    ["", "", "", "", "", "", ""],
    ["", "", "", "", "", "", ""]
  ];
} else {
  board = [
    ["", "", ""],
    ["", "", ""],
    ["", "", ""]
  ];
}
boardDiv.classList.add(isP4 ? "puissance4" : "morpion");

// affichage du tableau des scores
function updateScoreboard() {
  roundElem.textContent = round;
  scoreXElem.textContent = scoreX;
  scoreOElem.textContent = scoreO;
}

// Affichage du tableau, initialisation de l'évènement au clic de l'user
function displayBoard() {
  boardDiv.innerHTML = "";
  board.forEach((row, rowIndex) => {
    row.forEach((cellValue, colIndex) => {
      const cell = document.createElement("div");
      cell.classList.add("cell");
      if (isP4) {
        if (cellValue === "X") {
          cell.classList.add("redToken");
        } else if (cellValue === "O") {
          cell.classList.add("blueToken");
        }
      } else if (isMorpion) {
        cell.textContent = cellValue;
      }
      if (cellValue === "" && !gameOver) {
        cell.addEventListener("click", () => {
          if (isP4) {
            makeMoveP4(colIndex);
          } else {
            makeMove(rowIndex, colIndex);
          }
        });
      }
      boardDiv.appendChild(cell);
    });
  });
}

// gestion des coups pour le morpion
function makeMove(row, col) {
  if (board[row][col] !== "" || gameOver === true) {
    return;
  }
  board[row][col] = currentPlayer;
  popSound.play();
  displayBoard();
  
  if (checkWin(currentPlayer)) {
    gameOver = true
    displayWin(currentPlayer)
    return
  }
  if (boardFull()) {
    gameOver = true;
    endMessage.textContent = "Match nul !";
    updateScoreboard();
    return;
  }
  
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  if (isMorpion) {
    computerMove();
  }
}

// gestion des coups pour puissance 4 (avec gravité)
function makeMoveP4(col) {
  if (gameOver) return;
  
  // Trouver la ligne la plus basse disponible dans cette colonne
  let row = -1;
  for (let i = 5; i >= 0; i--) {
    if (board[i][col] === "") {
      row = i;
      break;
    }
  }
  
  if (row === -1) return; // Colonne pleine
  
  board[row][col] = currentPlayer;
  popSound.play();
  displayBoard();
  
  if (checkWinP4(currentPlayer)) {
    gameOver = true
    displayWin(currentPlayer)
    return
  }
  if (boardFull()) {
    gameOver = true;
    endMessage.textContent = "Match nul !";
    updateScoreboard();
    return;
  }
  
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  const colorName = currentPlayer === "X" ? "rouge" : "bleu";
  endMessage.textContent = `Au tour du joueur ${colorName}`;
  computerMove();
}

// ordinateur
function computerMove() {
  if (currentPlayer === "O" && vsComputerCheckbox.checked) {
    setTimeout(() => {
      if (isP4) {
        // Pour puissance 4, choisir une colonne au hasard
        const availableCols = [];
        for (let col = 0; col < 7; col++) {
          if (board[0][col] === "") {
            availableCols.push(col);
          }
        }
        if (availableCols.length > 0) {
          const randomCol = availableCols[Math.floor(Math.random() * availableCols.length)];
          makeMoveP4(randomCol);
        }
      } else {
        // Pour morpion
        const emptyCells = [];
        board.forEach((row, rowIndex) => {
          row.forEach((cellValue, colIndex) => {
            if (cellValue === "") {
              emptyCells.push([rowIndex, colIndex]);
            }
          });
        });
        if (emptyCells.length > 0) {
          const randomIndex = Math.floor(Math.random() * emptyCells.length);
          const [rowIndex, colIndex] = emptyCells[randomIndex];
          makeMove(rowIndex, colIndex);
        }
      }
    }, 800);
  }
}

// conditions de victoire morpion
function checkWin(player) {
  let win = false;
  // lignes
  board.forEach(row => {
    if (row[0] === player && row[1] === player && row[2] === player) {
      win = true;
    }
  });
  // colonnes
  for (let col = 0; col < 3; col++) {
    if (board[0][col] === player && board[1][col] === player && board[2][col] === player) {
      win = true;
    }
  }
  // diagonales
  if (
    (board[0][0] === player && board[1][1] === player && board[2][2] === player) ||
    (board[0][2] === player && board[1][1] === player && board[2][0] === player)
  ) {
    win = true;
  }
  return win;
}

// conditions de victoire puissance 4 (corrigée)
function checkWinP4(player) {
  // Vérifier horizontal
  for (let row = 0; row < 6; row++) {
    for (let col = 0; col < 4; col++) {
      if (board[row][col] === player &&
          board[row][col + 1] === player &&
          board[row][col + 2] === player &&
          board[row][col + 3] === player) {
        return true;
      }
    }
  }
  
  // Vérifier vertical
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 7; col++) {
      if (board[row][col] === player &&
          board[row + 1][col] === player &&
          board[row + 2][col] === player &&
          board[row + 3][col] === player) {
        return true;
      }
    }
  }
  
  // Vérifier diagonale descendante
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 4; col++) {
      if (board[row][col] === player &&
          board[row + 1][col + 1] === player &&
          board[row + 2][col + 2] === player &&
          board[row + 3][col + 3] === player) {
        return true;
      }
    }
  }
  
  // Vérifier diagonale montante
  for (let row = 3; row < 6; row++) {
    for (let col = 0; col < 4; col++) {
      if (board[row][col] === player &&
          board[row - 1][col + 1] === player &&
          board[row - 2][col + 2] === player &&
          board[row - 3][col + 3] === player) {
        return true;
      }
    }
  }
  
  return false;
}

//affichage victoire
function displayWin(player) {
  if (player === "X") {
    scoreX++;
    if (isMorpion) endMessage.textContent = `Le joueur ${player} a gagné !`;
    else if (isP4) endMessage.textContent = `Le joueur rouge a gagné !`;
  } else {
    scoreO++;
    if (isMorpion) endMessage.textContent = `Le joueur ${player} a gagné !`;
    else if (isP4) endMessage.textContent = `Le joueur bleu a gagné !`;
  }
  updateScoreboard();
}

// déterminer si la grille est pleine (match nul)
function boardFull() {
  return board.every(row => row.every(cell => cell !== ""));
}

// bouton rejouer
replayBtn.addEventListener("click", () => {
  board.forEach((row, rowIndex) => {
    row.forEach((_, colIndex) => {
      board[rowIndex][colIndex] = "";
    });
  });
  round++;
  currentPlayer = "X";
  gameOver = false;
  if (isP4) {
    endMessage.textContent = "Le joueur rouge commence !";
  } else {
    endMessage.textContent = "Le joueur X commence !";
  }
  updateScoreboard();
  displayBoard();
});

// affichage initial du jeu selon choix
if (isP4) {
  endMessage.textContent = "Le joueur rouge commence !";
} else {
  endMessage.textContent = "Le joueur X commence !";
}
displayBoard();