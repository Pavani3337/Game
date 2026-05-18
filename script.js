// GAME SWITCH
function showGame(game) {

    document.getElementById("rpsGame").style.display = "none";
    document.getElementById("guessGame").style.display = "none";

    if (game === "rps") {
        document.getElementById("rpsGame").style.display = "block";
    }

    if (game === "guess") {
        document.getElementById("guessGame").style.display = "block";
        resetNumber();
    }
}

/////////////////////////////
// ROCK PAPER SCISSORS
/////////////////////////////

let userScore = 0;
let compScore = 0;

function playRPS(userChoice) {

    let choices = ["Rock", "Paper", "Scissors"];
    let compChoice = choices[Math.floor(Math.random() * 3)];

    let result = "";

    if (userChoice === compChoice) {
        result = "Draw!";
    }
    else if (
        (userChoice === "Rock" && compChoice === "Scissors") ||
        (userChoice === "Paper" && compChoice === "Rock") ||
        (userChoice === "Scissors" && compChoice === "Paper")
    ) {
        result = "You Win!";
        userScore++;
    } else {
        result = "Computer Wins!";
        compScore++;
    }

    document.getElementById("rpsResult").innerText =
        `You: ${userChoice} | Computer: ${compChoice} → ${result}`;

    document.getElementById("rpsScore").innerText =
        `You: ${userScore} | Computer: ${compScore}`;
}

/////////////////////////////
// GUESS NUMBER GAME
/////////////////////////////

let randomNumber = 0;

function resetNumber() {
    randomNumber = Math.floor(Math.random() * 10) + 1;
    document.getElementById("guessResult").innerText = "New number generated!";
}

function checkGuess() {

    let userGuess = parseInt(document.getElementById("guessInput").value);

    if (userGuess === randomNumber) {
        document.getElementById("guessResult").innerText = "🎉 Correct Guess!";
    } else if (userGuess > randomNumber) {
        document.getElementById("guessResult").innerText = "Too High!";
    } else {
        document.getElementById("guessResult").innerText = "Too Low!";
    }
}