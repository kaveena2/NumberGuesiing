let randomNumber = Math.floor(Math.random() * 100) + 1;

let attempts = 0;

function checkGuess() {
    let input = document.getElementById("guessInput");
    let userGuess = Number(input.value);
    let message = document.getElementById("message");
