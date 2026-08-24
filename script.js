let computerChoice = "";
let humanChoice = "";

let computerScore = 0;
let humanScore = 0;

function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

const rpsNumber = getRandomInt(3);

console.log(rpsNumber);

function getComputerChoice(choiceNumber) {
    if (choiceNumber === 0) {
        computerChoice = "Rock";
    } else if (choiceNumber === 1) {
        computerChoice = "Paper";
    } else if (choiceNumber === 2) {
        computerChoice = "Scissors"
    }
    return computerChoice
}

console.log(getComputerChoice(rpsNumber));
