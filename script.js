const playerMove = document.querySelectorAll('.player-move'); // This gets the node from the DOM for us to use.

let humanScore = 0;
let computerScore = 0;
let roundsPlayed = 0;
let maxPlayed = 5;

playerMove.forEach((button) => {
  button.addEventListener("click", (event) => {      
    const playerChoice = event.target.textContent;
    const computerChoice = getcomputerChoice();

    console.log(`Player choice: ${playerChoice}`);
    console.log(`Computer choice: ${computerChoice}`);

    let result = decideResult(playerChoice, computerChoice);

    if (result === "win") {
      humanScore++;
    } else if (result === "lose") {
      computerScore++;
    } 

    roundsPlayed++

    // if (roundsPlayed >= maxPlayed) {
    //   console.log("Game over! Please reset to play again.");
    //   return;
    // }

    console.log(`Round ${roundsPlayed}: \n Player chose ${playerChoice}, Computer chose ${computerChoice}. \n Result: ${result}.`);
    console.log(`Current Score: Human ${humanScore} - Computer ${computerScore}`);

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
    console.log("FINAL RESULT: 🎉 You are the winner of the game");
  } else if (humanScore < computerScore) {
    console.log("FINAL RESULT: 💻 Computer wins the game!")
  } else {
    console.log("🤝 It's an overall tie!");
  }
}