console.log("Rock, Paper, Scissors Game")

const buttons = document.querySelectorAll('#buttons button');
const resultsDiv = document.getElementById('results');

let playerScore = 0;
let computerScore = 0;

// Create the rock, scissors, papers buttons
//var rockBtn = document.createElement('button');
//var scissorsBtn = document.createElement('button');
//var paperBtn = document.createElement('button');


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
// if done with an array const options = ["Rock", "Paper", "Scissors"];

function getplayerSelection() {
    let playerSelection = ("Choose rock, paper, or scissors:").toLowerCase();

    while (
        playerSelection !== "rock" &&
        playerSelection !== "paper" &&
        playerSelection !== "scissors" 
    ) {
//        alert("Invalid choice. Please choose rock, paper, or scissors.");
//        playerSelection = prompt("Choose rock, paper, or scissors:").toLowerCase();
    }
    return playerSelection.toLowerCase();
}

function playRound(playerSelection, computerChoice) {
//    console.log(`Player choice: ${playerSelection}`);
    console.log(`Computer choice: ${computerChoice}`);

    if (playerSelection === computerChoice) {
//        console.log("It's a draw! Try again!");
        return "it's a draw! Try again!";
    } else if (
        (playerSelection === "rock" && computerChoice === "scissors") ||
        (playerSelection === "paper" && computerChoice === "rock") ||
        (playerSelection === "scissors" && computerChoice === "paper")
    )   {
//        console.log(`You Win! ${playerSelection} beats ${computerChoice}!`);
        playerScore++;
        return "You Win! ${playerSelection} beats ${computerChoice}!";
    } else {
        console.log(`You Lose! ${computerChoice} beats ${playerSelection}!`);
        computerScore++;
        return "You Lose! ${computerChoice} beats ${playerSelection}";
    }
}

const playerSelection = getplayerSelection();
const computerSelection = getComputerChoice();
const rockBtn = document.getElementById("rock");
const paperBtn = document.getElementById("paper");
const scissorsBtn = document.getElementById("scissors");


rockBtn.addEventListener('click', () => playRound("rock"));
paperBtn.addEventListener('click', () => playerRound("paper"));
scissorsBtn.addEventListener('click', () => playRound("scissors"));


playRound(playerSelection, computerSelection);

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
//    for (let i = 0; i < 5; i++) {
//        const playerSelection = getplayerSelection();
//        if (playerSelection === null) {
//            break;
//        }
//        const computerChoice = getComputerChoice();
//        playRound(playerSelection, computerChoice);
//        console.log(`Players score: ${playerScore} - ${computerScore} Computer\n`);
//    }
//
//   if (playerScore > computerScore) {
//        alert(`Final score: You: ${playerScore} | Computer: ${computerScore}. You Win!`);   
//    } else if (computerScore > playerScore) {
//        alert(`Final score: You: ${playerScore} | Computer: ${computerScore}. You Lose! Better luck next time.`);
//    } else {
//        alert(`Final score: You: ${playerScore} | Computer ${computerScore}. It's a draw...`);
//    }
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

playGame();