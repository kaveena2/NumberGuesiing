let randomNumber = Math.floor(Math.random() * 100) + 1;

let attempts = 0;

function checkGuess() {
    let input = document.getElementById("guessInput");
    let userGuess = Number(input.value);
    let message = document.getElementById("message");

      if (input.value === "" || userGuess < 1 || userGuess > 100) {
        message.textContent = "Please enter a number between 1 and 100!";
        return;
    }
    attempts++;
    document.getElementById("attemptCount").textContent = attempts;