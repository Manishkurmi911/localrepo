let secret = Math.floor(Math.random() * 20) + 1;
let attempts = 0;
let gameOver = false;

const guessInput = document.getElementById("guess");
const checkBtn = document.getElementById("check");
const resetBtn = document.getElementById("reset");
const msg = document.getElementById("msg");
const attemptsEl = document.getElementById("attempts");

function setMessage(text, color = "#1f2937") {
  msg.textContent = text;
  msg.style.color = color;
}

function checkGuess() {
  if (gameOver) return;

  const guess = Number(guessInput.value);
  if (!Number.isInteger(guess) || guess < 1 || guess > 20) {
    setMessage("Enter a whole number from 1 to 20.", "#dc2626");
    return;
  }

  attempts++;
  attemptsEl.textContent = attempts;

  if (guess === secret) {
    setMessage(`Correct! The number was ${secret}. 🎉`, "#16a34a");
    gameOver = true;
  } else if (guess < secret) {
    setMessage("Too low. Try again!", "#d97706");
  } else {
    setMessage("Too high. Try again!", "#d97706");
  }

  guessInput.value = "";
  guessInput.focus();
}

function resetGame() {
  secret = Math.floor(Math.random() * 20) + 1;
  attempts = 0;
  gameOver = false;
  attemptsEl.textContent = "0";
  guessInput.value = "";
  setMessage("New game started. Take a guess!");
  guessInput.focus();
}

checkBtn.addEventListener("click", checkGuess);
resetBtn.addEventListener("click", resetGame);
guessInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") checkGuess();
});