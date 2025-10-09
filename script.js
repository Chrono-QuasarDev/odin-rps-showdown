const playerMove = document.querySelectorAll('.player-move'); // This gets the node from the DOM for us to use.

const resultOnPage = document.querySelector("#displayResultOnPage");
resultOnPage.style.cssText = "border: 2px solid black; padding: 0.5rem; margin-block: 1rem;";
resultOnPage.style.background = "pink";

const displayPlayerChoice = document.createElement("p");

const displayComputerChoice = document.createElement("p");

const displayResult = document.createElement("p");

const displayScore = document.createElement("p");

const overallChampion = document.createElement("p");

let humanScore = 0;
let computerScore = 0;
let roundsPlayed = 0;
let maxPlayed = 5;

playerMove.forEach((button) => {
  button.addEventListener("click", (event) => {      
    const playerChoice = event.target.textContent;
    const computerChoice = getcomputerChoice();

    displayPlayerChoice.textContent = `Player choice: ${playerChoice}`;
    displayComputerChoice.textContent = `Computer choice: ${computerChoice}`;

    resultOnPage.appendChild(displayPlayerChoice);
    resultOnPage.appendChild(displayComputerChoice);

    let result = decideResult(playerChoice, computerChoice);

    if (result === "win") {
      humanScore++;
    } else if (result === "lose") {
      computerScore++;
    } 

    roundsPlayed++

    displayResult.textContent = `Round ${roundsPlayed}: \n Player chose ${playerChoice}, Computer chose ${computerChoice}. \n Result: ${result}.`;
    displayScore.textContent = `Current Score: Human ${humanScore} - Computer ${computerScore}`;

    resultOnPage.appendChild(displayResult);
    resultOnPage.appendChild(displayScore);

    if (roundsPlayed === maxPlayed) {
      logFinalWinner(humanScore, computerScore);
    }
  });
});

// Now that we have the players choice lets make the computers choice.

function getcomputerChoice() {
  const computerMove = Math.random();

  let choice;
  if (computerMove >= 0 && computerMove <= 1/3) {
    choice = 'Rock';
  } else if (computerMove > 1/3 && computerMove <= 2/3) {
    choice = 'Paper';
  } else if (computerMove > 2/3 && computerMove <= 1) {
    choice = 'Scissors';
  }

  return choice;
}

function decideResult(human, computer) {
  if (human === computer) {
    return "tie";
  }

  if (
    (human === "Rock" && computer === "Scissors") ||
    (human === "Paper" && computer === "Rock") ||
    (human === "Scissors" && computer === "Paper")
  ) {
    return `win`;
  } else {
    return `lose`;
  }
}


function logFinalWinner(humanScore, computerScore) {
  if (humanScore > computerScore) {
    overallChampion.textContent = "FINAL RESULT: 🎉 You are the winner of the game";
  } else if (humanScore < computerScore) {
    overallChampion.textContent = "FINAL RESULT: 💻 Computer wins the game!";
  } else {
    overallChampion.textContent = "🤝 It's an overall tie!";
  }
  return resultOnPage.appendChild(overallChampion);
}