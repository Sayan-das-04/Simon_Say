let gameSeq = [];
let userSeq = [];

let btns = ["red", "green", "yellow", "blue"];

let started = false;
let level = 0;
let highScore = 0;

let h2 = document.querySelector("h2");
let startBtn = document.querySelector("#start-btn");

// Start Game
startBtn.addEventListener("click", () => {
  if (!started) {
    started = true;
    startBtn.style.display = "none";
    levelUp();
  }
});

// Flash for Game Sequence
function btnFlash(btn) {
  btn.classList.add("flash");

  setTimeout(() => {
    btn.classList.remove("flash");
  }, 250);
}

// Flash for User Click
function userFlash(btn) {
  btn.classList.add("userflash");

  setTimeout(() => {
    btn.classList.remove("userflash");
  }, 250);
}

// Next Level
function levelUp() {
  userSeq = [];
  level++;

  h2.innerText = `Level ${level} | High Score: ${highScore}`;

  let randmIdx = Math.floor(Math.random() * btns.length);
  let randmColour = btns[randmIdx];

  gameSeq.push(randmColour);

  let randmBtn = document.querySelector(`.${randmColour}`);
  btnFlash(randmBtn);

  console.log("Game Sequence:", gameSeq);
}

// Check User Answer
function checkAns() {
  let idx = userSeq.length - 1;

  if (userSeq[idx] === gameSeq[idx]) {
    // Entire sequence matched
    if (userSeq.length === gameSeq.length) {
      setTimeout(() => {
        levelUp();
      }, 1000);
    }
  } else {
    gameOver();
  }
}

// Button Click
function btnPress() {
  if (!started) return;

  let btn = this;

  userFlash(btn);

  let userColour = btn.getAttribute("id");

  userSeq.push(userColour);

  console.log("User Sequence:", userSeq);

  checkAns();
}

// Game Over
function gameOver() {
  if (level > highScore) {
    highScore = level;
  }

  h2.innerHTML = `
    Game Over!! Your score was <b>${level}</b><br>
    Highest Score: <b>${highScore}</b><br>
    Click Start Game to play again.
  `;

  document.body.style.backgroundColor = "red";

  setTimeout(() => {
    document.body.style.backgroundColor = "white";
  }, 300);

  startBtn.style.display = "inline-block";

  resetGame();
}

// Reset
function resetGame() {
  started = false;
  gameSeq = [];
  userSeq = [];
  level = 0;
}

// Add Event Listener to Buttons
let allBtns = document.querySelectorAll(".btn");

for (let btn of allBtns) {
  btn.addEventListener("click", btnPress);
}
