const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const scoreEl = document.getElementById("score");
const finalScoreEl = document.getElementById("finalScore");
const gameOverEl = document.getElementById("gameOver");
const restartBtn = document.getElementById("restart");

const box = 20;                       // size of each square
const tiles = canvas.width / box;     // 20 x 20 grid

let snake, direction, nextDirection, food, score, loop;

function init() {
  snake = [{ x: 10, y: 10 }];
  direction = { x: 1, y: 0 };
  nextDirection = direction;
  score = 0;
  scoreEl.textContent = score;
  gameOverEl.classList.add("hidden");
  placeFood();
  clearInterval(loop);
  loop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * tiles),
      y: Math.floor(Math.random() * tiles),
    };
  } while (snake.some((s) => s.x === food.x && s.y === food.y));
}

function update() {
  direction = nextDirection;
  const head = {
    x: snake[0].x + direction.x,
    y: snake[0].y + direction.y,
  };

  // hit wall or yourself
  const hitWall = head.x < 0 || head.y < 0 || head.x >= tiles || head.y >= tiles;
  const hitSelf = snake.some((s) => s.x === head.x && s.y === head.y);
  if (hitWall || hitSelf) {
    return endGame();
  }

  snake.unshift(head);

  if (head.x === food.x && head.y === food.y) {
    score++;
    scoreEl.textContent = score;
    placeFood();
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#111";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // food
  ctx.fillStyle = "#ef4444";
  ctx.fillRect(food.x * box, food.y * box, box - 2, box - 2);

  // snake
  snake.forEach((part, i) => {
    ctx.fillStyle = i === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box, part.y * box, box - 2, box - 2);
  });
}

function endGame() {
  clearInterval(loop);
  finalScoreEl.textContent = score;
  gameOverEl.classList.remove("hidden");
}

document.addEventListener("keydown", (e) => {
  const key = e.key;
  if (key === "ArrowUp" && direction.y !== 1) nextDirection = { x: 0, y: -1 };
  if (key === "ArrowDown" && direction.y !== -1) nextDirection = { x: 0, y: 1 };
  if (key === "ArrowLeft" && direction.x !== 1) nextDirection = { x: -1, y: 0 };
  if (key === "ArrowRight" && direction.x !== -1) nextDirection = { x: 1, y: 0 };

  if (key.startsWith("Arrow")) e.preventDefault(); // stop page scrolling
});

restartBtn.addEventListener("click", init);

init();