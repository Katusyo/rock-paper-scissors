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

function playRound(playerSelection, computerChoice) {
    console.log(`Computer choice: ${computerChoice}`);

    if (playerSelection === computerChoice) {
        return "it's a draw! Try again!";
    } else if (
        (playerSelection === "rock" && computerChoice === "scissors") ||
        (playerSelection === "paper" && computerChoice === "rock") ||
        (playerSelection === "scissors" && computerChoice === "paper")
    )   {
        playerScore++;
        return `You Win! ${playerSelection} beats ${computerChoice}!`;
    } else {
        console.log(`You Lose! ${computerChoice} beats ${playerSelection}!`);
        computerScore++;
        return `You Lose! ${computerChoice} beats ${playerSelection}`;
    }
}

const computerSelection = getComputerChoice();
const rockBtn = document.getElementById("rock");
const paperBtn = document.getElementById("paper");
const scissorsBtn = document.getElementById("scissors");


rockBtn.addEventListener('click', () => playRound("rock"));
paperBtn.addEventListener('click', () => playerRound("paper"));
scissorsBtn.addEventListener('click', () => playRound("scissors"));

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
        const computerChoice = getComputerChoice();
        const roundResult = playRound(playerSelection, computerChoice);
        updateResults(roundResult);
    })
})