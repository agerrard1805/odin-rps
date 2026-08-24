let computerChoice = "";
let humanChoice = "";

let computerScore = 0;
let humanScore = 0;

function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

const randNumber = getRandomInt(3);

console.log(randNumber);

function getComputerChoice(rpsNumber) {
    if (rpsNumber === 0) {
        computerChoice = "ROCK";
    } else if (rpsNumber === 1) {
        computerChoice = "PAPER";
    } else if (rpsNumber === 2) {
        computerChoice = "SCISSORS"
    }
    return computerChoice
}

console.log(getComputerChoice(randNumber));

let rpsQuestion = prompt("Please enter rock, paper, or scissors.");
let rpsQuestionUpper = rpsQuestion.toUpperCase();

console.log(rpsQuestionUpper);

function getHumanChoice(humanInput) {
    if (humanInput === "ROCK" ||  humanInput === "PAPER" || humanInput === "SCISSORS") {
        console.log("Valid choice");
    } else {
        console.log("Invalid choice. Refresh and try again.");
    }
}

console.log(getHumanChoice(rpsQuestionUpper));