let playerScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll(".choice");
const message = document.getElementById("message");

const playerScorePara = document.querySelector("#player-score");
const computerScorePara = document.querySelector("#computer-score");


const gencomputerChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
};

const drawGame = () => {
message.innerText = "It's a draw! play again.";
message.style.backgroundColor = "gray";
};

const showWinner = (playerWins, playerChoice, computerChoice) => {
    if(playerWins) {
        playerScore++;
        playerScorePara.innerText = playerScore;
        message.innerText = `You win! Your ${playerChoice} beats ${computerChoice}`;
        message.style.backgroundColor = "green";
    } else {
        computerScore++;
        computerScorePara.innerText = computerScore;
        message.innerText = `You lose! ${computerChoice} beats Your ${playerChoice}`;
        message.style.backgroundColor = "red";
    }
};


const playGame = (playerChoice) => {
// Generate computer choice
const computerChoice = gencomputerChoice();

if(playerChoice === computerChoice) {
    // It's a draw
    drawGame();
} else{
    let playerWins = true;
    if(playerChoice === "rock" ) {
        //scissors , paper
        playerWins = computerChoice === "paper" ? false : true;
    } else if(playerChoice === "paper") {
        //rock , scissors
        playerWins = computerChoice === "scissors" ? false : true;
    } else {
        //rock , paper
        playerWins = computerChoice === "rock" ? false : true;
    }
    showWinner(playerWins, playerChoice , computerChoice);
}
};


choices.forEach(choice => {
    choice.addEventListener("click", () => {
        const playerChoice = choice.getAttribute("id");
        playGame(playerChoice);
});
});