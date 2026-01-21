const choices = ['rock', 'paper', 'scissor'];
const playerDisplay = document.getElementById('playerDisplay');
const computerDisplay = document.getElementById('computerDisplay');
const resultDisplay = document.getElementById('resultDisplay');
const playerScoreDisplay = document.getElementById('playerScoreDisplay');
const computerScoreDisplay = document.getElementById('computerScoreDisplay');
let playerScore = 0;
let computerScore = 0;

const rules = {
  rock: 'scissor',
  paper: 'rock',
  scissor: 'paper',
};

function game(playerChoice) {
  const computerChoice = choices[Math.floor(Math.random() * 3)];
  let result = '';
  if (computerChoice === playerChoice) {
    result = 'ITS A TIE';
  } else if (rules[playerChoice] === computerChoice) {
    result = 'YOU WIN';
  } else {
    result = 'YOU LOSE';
  }

  playerDisplay.textContent = `PLAYER:${playerChoice}`;
  computerDisplay.textContent = `COMPUTER:${computerChoice}`;
  resultDisplay.textContent = result;

  if (result === 'YOU WIN') {
    playerScore++;
    playerScoreDisplay.textContent = playerScore;
  } else if (result === 'YOU LOSE') {
    computerScore++;
    computerScoreDisplay.textContent = computerScore;
  }
}
