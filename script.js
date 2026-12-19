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

    if (userGuess === randomNumber) {
        message.textContent = "🎉 Congratulations! You Won!";
    } else if (userGuess < randomNumber) {
        message.textContent = "📉 Too Low! Try Again.";
    } else {
        message.textContent = "📈 Too High! Try Again.";
    }
    input.value = "";
}

function resetGame
() {
    randomNumber = Math.floor(Math.random() * 100) + 1
;
    attempts = 0
;
    document.getElementById("attemptCount").textContent = 0
;
    document.getElementById("message").textContent = "Good luck! 😊"
;
    document.getElementById("guessInput").value = ""
;
}