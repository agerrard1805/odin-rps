let computerChoice = "";
let humanChoice = "";

let computerScore = 0;
let humanScore = 0;

roundCount = 0;

// Generates a random number between 1 and 3
function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

let randNumber = getRandomInt(3);

// console.log(randNumber);

// Uses the random number we generated to choose rock, paper or scissors
function getComputerChoice(rpsNumber) {
    if (rpsNumber === 0) {
        computerChoice = "ROCK";
    } else if (rpsNumber === 1) {
        computerChoice = "PAPER";
    } else if (rpsNumber === 2) {
        computerChoice = "SCISSORS"
    }
    return computerChoice;
}

// console.log(getComputerChoice(randNumber));

const rpsQuestion = "Please enter rock, paper, or scissors.";

// console.log(rpsQuestionUpper);

// Validates human input
function getHumanChoice(humanInput) {
    if (humanInput === "ROCK" ||  humanInput === "PAPER" || humanInput === "SCISSORS") {
        // console.log("Valid choice");
    } else {
        // console.log("Invalid choice. Refresh and try again.");
    }
    return humanInput;
}

// console.log(getHumanChoice(rpsQuestionUpper));

// Compares human input to computer input to determine winner and iterates round count
function playRound(humanRPS, computerRPS) {
    if (humanRPS === computerRPS) {
        console.log("It's a tie! No points will be awarded");
    } else if ((humanRPS === "ROCK" && computerRPS === "PAPER") || (humanRPS === "SCISSORS" && computerRPS === "ROCK") || (humanRPS === "PAPER" && computerRPS === "SCISSORS")) {
        computerScore++;
        console.log("Computer wins! " + computerRPS + " beats " + humanRPS + " Score is: " + humanScore + " to the human and " + computerScore + " to the computer");
    } else if ((humanRPS === "ROCK" && computerRPS === "SCISSORS") || (humanRPS === "SCISSORS" && computerRPS === "PAPER") || (humanRPS === "PAPER" && computerRPS === "ROCK")) {
        humanScore++
        console.log("Human wins! " + humanRPS + " beats " + computerRPS + " Score is: " + humanScore + " to the human and " + computerScore + " to the computer");
    }
    roundCount++;
}

// Loops round asking for player input and then running previous function.
while (roundCount < 6) {
let userInput = prompt(rpsQuestion);
let userInputUpper = userInput.toUpperCase();
randNumber = getRandomInt(3);
playRound(getHumanChoice(userInputUpper), getComputerChoice(randNumber));
}

// Displays final score to user and the overall winner
console.log("Final score is " + humanScore + " to human, and " + computerScore + " to the computer.")
if (humanScore > computerScore) {
    console.log("Human wins!");
} else if (humanScore < computerScore) {
    console.log("Computer wins!")
} else {
    console.log("It's a tie!")
}