const board = document.getElementById("board");
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("statusText");
const resetBtn = document.getElementById("resetBtn");

let currentPlayer = "X";
let gameActive = true;
let gameState = ["","","","","","","","",""];

const winningConditions = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

function handleCellClick(e){
  const cell = e.target;
  const index = cell.getAttribute("data-index");

  if(gameState[index] !== "" || !gameActive) return;

  gameState[index] = currentPlayer;
  cell.innerText = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase());

  checkResult();
}

function checkResult(){
  let roundWon = false;

  for(let i=0;i<winningConditions.length;i++){
    const [a,b,c] = winningConditions[i];
    if(gameState[a] && gameState[a] === gameState[b] && gameState[a] === gameState[c]){
      roundWon = true;
      break;
    }
  }

  if(roundWon){
    statusText.innerText = `Player ${currentPlayer} Wins! 🎉`;
    gameActive = false;
    return;
  }

  if(!gameState.includes("")){
    statusText.innerText = "It's a Draw 😐";
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.innerText = `Player ${currentPlayer} Turn`;
}

function resetGame(){
  currentPlayer = "X";
  gameActive = true;
  gameState = ["","","","","","","","",""];
  statusText.innerText = "Player X Turn";
  cells.forEach(cell=>{
    cell.innerText="";
    cell.classList.remove("x","o");
  });
}

cells.forEach(cell => cell.addEventListener("click", handleCellClick));
resetBtn.addEventListener("click", resetGame);
