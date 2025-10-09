console.log("Rock, Paper, Scissors Game")

const buttons = document.querySelectorAll('#buttons button');
const resultsDiv = document.getElementById('results');

let playerScore = 0;
let computerScore = 0;

function getComputerChoice() {
    const computerChoice = Math.floor(Math.random() * 3) + 1;

    if (computerChoice === 1) {
        return "rock";
    } else if (computerChoice === 2) {
        return "paper";
    } else {
        return "scissors";
    }
}

const computerSelection = getComputerChoice();

function playRound(playerSelection, computerSelection) {

    if (playerSelection === computerSelection) {
        return "it's a draw! Try again!";
    } else if (
        (playerSelection === "rock" && computerSelection === "scissors") ||
        (playerSelection === "paper" && computerSelection === "rock") ||
        (playerSelection === "scissors" && computerSelection === "paper")
    ) {
        playerScore++;
        return `You Win! ${playerSelection} beats ${computerSelection}!`;
    } else {
        console.log(`You Lose! ${computerSelection} beats ${playerSelection}!`);
        computerScore++;
        return `You Lose! ${computerSelection} beats ${playerSelection}`;
    }
}


const rockBtn = document.getElementById("rock");
const paperBtn = document.getElementById("paper");
const scissorsBtn = document.getElementById("scissors");


function updateResults(message) {
    resultsDiv.textContent = message;
    resultsDiv.textContent += `Score: Player ${playerScore} - Computer ${computerScore}`;

    if (playerScore === 5) {
        resultsDiv.textContent += "\nPlayer wins the game!";
        disableButtons();
    } else if (computerScore === 5) {
        resultsDiv.textContent += "\nComputer wins the game!";
        disableButtons();
    }
}

function disableButtons() {
    buttons.forEach(button => {
        button.disabled = true;
    });
}

buttons.forEach(button => {
    button.addEventListener('click', (event) => {
        const playerSelection = event.target.id;
        const computerSelection = getComputerChoice();
        const roundResult = playRound(playerSelection, computerSelection);
        updateResults(roundResult);
    })
})