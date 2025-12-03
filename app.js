let gameSeq = [];
let userSeq = [];

let btns = ["yellow", "red", "purple", "green"];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");

document.addEventListener("keydown", function () {
  if (started == false) {
    console.log("game is started");
    started = true;
    levelUp();
  }
});

function gameFlash(el) {
  if (!el) return;
  el.classList.add("flash");
  setTimeout(function () {
    el.classList.remove("flash");
  }, 250);
}

function userFlash(el) {
  if (!el) return;
  el.classList.add("userflash");
  setTimeout(function () {
    el.classList.remove("userflash");
  }, 250);
}

function levelUp() {
  userSeq = [];
  level++;
  h2.innerText = `Level ${level}`;

  // use full length so index can be 0..3
  let randIdx = Math.floor(Math.random() * btns.length);
  let randColor = btns[randIdx];

  // find the element; use a selector that matches your HTML structure
  let randBtn = document.querySelector(`.btn.${randColor}`);
  gameSeq.push(randColor);
  console.log("gameSeq:", gameSeq);

  // flash the chosen button
  gameFlash(randBtn);
}

function checkAns(idx) {
  if (userSeq[idx] === gameSeq[idx]) {
    if (userSeq.length == gameSeq.length) {
      setTimeout(levelUp, 1000);
    }
  } else {
    // level was already incremented when sequence started, show completed levels
    const score = Math.max(0, level - 1);
    h2.innerHTML = `Game Over! Your score was <b>${score}</b> <br> Press any key to start.`;
    document.querySelector("body").style.backgroundColor = "red";
    setTimeout(function () {
      document.querySelector("body").style.backgroundColor = "white";
    }, 150);
    reset();
  }
}

function btnPress() {
  // ignore clicks before the game starts
  if (!started) {
    console.log("Click ignored. Game not started.");
    return;
  }

  let btn = this;
  userFlash(btn);

  // get color from class list (must match items in btns array)
  const userColor = btns.find(c => btn.classList.contains(c));
  if (!userColor) {
    console.warn("Clicked button has no matching color class:", btn.className);
    return;
  }

  userSeq.push(userColor);
  checkAns(userSeq.length - 1);
}

let allBtns = document.querySelectorAll(".btn");
for (const button of allBtns) {
  button.addEventListener("click", btnPress);
}

function reset() {
  started = false;
  gameSeq = [];
  userSeq = [];
  level = 0;
}
