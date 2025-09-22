const boardDiv = document.getElementById('board');
const endMessage = document.getElementById('endMessage');
const replayBtn = document.getElementById('replay');
const popSound = new Audio("assets/sounds/pop-sound.mp3");
const roundElem = document.getElementById('round');
const scoreXElem = document.getElementById('scoreX');
const scoreOElem = document.getElementById('scoreO');
const vsComputerCheckbox = document.getElementById('vsComputer');
const selectP4 = document.getElementById('puissance4');
const selectMorpion = document.getElementById('morpion');
const isMorpion = window.location.pathname.includes("index.html");
const isP4 = window.location.pathname.includes("puissance4.html");
let board = [];
let currentPlayer = "X";
let gameOver = false;
let round = 1;
let scoreX = 0;
let scoreO = 0;

selectP4.addEventListener("click", () => {
  window.location.assign('puissance4.html')
});

selectMorpion.addEventListener("click", () => {
  window.location.assign('index.html')
});

//initialisation du tableau selon le choix
if (isMorpion) {
  for (let i = 0; i < 3; i++) {
    let row = [];
    for (let j = 0; j < 3; j++) {
      row.push("");
    }
    board.push(row);
  }
} else if (isP4) {
  for (let i = 0; i < 6; i++) {
    let row = [];
    for (let j = 0; j < 7; j++) {
      row.push("");
    }
    board.push(row);
  }
}
boardDiv.classList.add(isMorpion ? "morpion" : "puissance4");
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
          makeMove(rowIndex, colIndex);
        });
      }
      boardDiv.appendChild(cell);
    });
  });
}

// gestion des coups des joueurs, alternance des joueurs
function makeMove(row, col) {
  if (board[row][col] !== "" || gameOver === true) {
    return;
  }
  board[row][col] = currentPlayer;
  popSound.play();
  displayBoard();
  if (isMorpion) {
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
  } else if (isP4) {
    if (checkwinP4(currentPlayer)) {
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
  }
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  if (isP4) {
    const colorName = currentPlayer === "X" ? "rouge" : "bleu";
    endMessage.textContent = `Au tour du joueur ${colorName}`
  }
  computerMove()
}

// ordinateur
function computerMove() {
  if (currentPlayer === "O" && vsComputerCheckbox.checked) {
    setTimeout(() => {
      const emptyCells = [];
      board.forEach((row, rowIndex) => {
        row.forEach((cellValue, colIndex) => {
          if (cellValue === "") {
            emptyCells.push([rowIndex, colIndex]);
          }
        });
      });
      const randomIndex = Math.floor(Math.random() * emptyCells.length);
      const [rowIndex, colIndex] = emptyCells[randomIndex];
      makeMove(rowIndex, colIndex);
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

// conditions de victoire p4 (A FINIR)
function checkwinP4() {
    for (let i = 0; i < board.length; i++) {
        for (let j = 0; j < board[i].length; j++) {
            if (board[i][j - 3] && board[i][j - 3] != "" && board[i][j] == board[i][j - 1] && board[i][j - 1] == board[i][j - 2] && board[i][j - 2] == board[i][j - 3] ||
                board[i - 3] && board[i][j] != "" && board[i][j] == board[i - 1][j] && board[i - 1][j] == board[i - 2][j] && board[i - 2][j] == board[i - 3][j]
            ) {
                console.log(currentPlayer + "win");
                gameOver = true
                displayWin()
                return
            }

            if (board[i - 3] && board[i - 3][j - 3] && board[i - 3][j - 3] != "" && board[i][j] == board[i - 1][j - 1] && board[i - 1][j - 1] == board[i - 2][j - 2] && board[i - 2][j - 2] == board[i - 3][j - 3] ||
                board[i + 3] && board[i + 3][j - 3] && board[i + 3][j - 3] != "" && board[i][j] == board[i + 1][j - 1] && board[i + 1][j - 1] == board[i + 2][j - 2] && board[i + 2][j - 2] == board[i + 3][j - 3]
            ) {
                console.log(currentPlayer + "win");
                gameOver = true
                displayWin()
                return
            }
        }
    }
}


//affichage victoire (FINIR D'ADAPTER POUR P4)
function displayWin(player) {
  endMessage.textContent = `Le joueur ${player} a gagné !`;
  if (currentPlayer === "X") {
    scoreX++;
    if (isMorpion) endMessage.textContent = `Le joueur ${player} a gagné !`;
    else if (isP4) endMessage.textContent = `Le joueur ${player} a gagné !`;
  } else {
    scoreO++;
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
  if (isMorpion) {
    endMessage.textContent = "Le joueur X commence !";
  } else if (isP4) {
    endMessage.textContent = "Le joueur rouge commence !";
  }
  updateScoreboard();
  displayBoard();
});

// affichage initial du jeu selon choix
if (isMorpion) {
  endMessage.textContent = "Le joueur X commence !";
} else if (isP4) {
  endMessage.textContent = "Le joueur rouge commence !";
}
displayBoard();