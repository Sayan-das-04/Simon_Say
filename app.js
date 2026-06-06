let gameSeq = [];
let userSeq = [];

let btns = ["red", "green", "yellow", "blue"];

let started = false;
let level = 0;
let highScore = 0; //
let h2 = document.querySelector("h2");

document.addEventListener("keypress", function () {
  if (!started) {
    console.log("game is started");
    started = true;
    levelUp();
  }
});

function btnFlash(btn) {
  btn.classList.add("flash");
  setTimeout(() => btn.classList.remove("flash"), 250);
}

function userFlash(btn) {
  btn.classList.add("userflash");
  setTimeout(() => btn.classList.remove("userflash"), 250);
}

function levelUp() {
  userSeq = [];
  level++;
  h2.innerText = `Level ${level} | High Score: ${highScore}`;

  let randmIdx = Math.floor(Math.random() * btns.length);
  let randmColour = btns[randmIdx];
  let randmbtn = document.querySelector(`.${randmColour}`);
  btnFlash(randmbtn);
  gameSeq.push(randmColour);
  console.log(gameSeq);
}

function checkAns() {
  let idx = userSeq.length - 1;
  if (userSeq[idx] === gameSeq[idx]) {
    if (userSeq.length === gameSeq.length) {
      setTimeout(levelUp, 1000);
    }
  } else {
    if (level > highScore) {
      highScore = level;
    }

    h2.innerHTML = `Game Over!! Your score was <b>${level}</b><br>
                        Highest Score: <b>${highScore}</b><br>
                        Press any key to restart.`;

    document.querySelector("body").style.backgroundColor = "red";
    setTimeout(() => {
      document.querySelector("body").style.backgroundColor = "white";
    }, 550);
    resetGame();
  }
}

function btnPress() {
  let btn = this;
  userFlash(btn);

  let userColour = btn.getAttribute("id");
  userSeq.push(userColour);

  checkAns();
}

function resetGame() {
  started = false;
  gameSeq = [];
  userSeq = [];
  level = 0;
}

let allBtns = document.querySelectorAll(".btn");
for (btn of allBtns) {
  btn.addEventListener("click", btnPress);
}
