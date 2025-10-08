const playerMove = document.querySelectorAll('.player-move'); // This gets the node from the DOM for us to use.

// querySelectorAll will create an array of the DOM nodes we selected and assigned to the playerMove variable. With that we use forEach array method to add an event listener to every button. The event listener then outputs the content of the button clicked.
playerMove.forEach((button) => {
  button.addEventListener("click", (event) => {
    playGame()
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


function playGame() {
  let humanScore = 0;
  let computerScore = 0;

  const playerChoice = event.target.textContent;
  const computerChoice = getcomputerChoice();

  console.log(`Player choice: ${playerChoice}`);
  console.log(`Computer choice: ${computerChoice}`);

  let result = decideResult(playerChoice, computerChoice);
  console.log(result);

  if (result === "win") {
    humanScore++;
  } else if (result === "lose") {
    computerScore++;
  }

  console.log(`Score: ${humanScore} : ${computerScore}`);
}