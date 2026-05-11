const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const box = 16;

let snake;
let food;
let direction;
let game;
let score = 0;
let speed = 120;

const scoreEl = document.getElementById("score");
const highEl = document.getElementById("high");
const speedText = document.getElementById("speedText");
const overlay = document.getElementById("overlay");

let highScore = localStorage.getItem("snakeHigh") || 0;
highEl.innerText = highScore;

function initGame(){

    snake = [
        {x:10*box, y:10*box}
    ];

    food = {
        x:Math.floor(Math.random()*19+1)*box,
        y:Math.floor(Math.random()*19+1)*box
    };

    direction = "RIGHT";

    score = 0;
    scoreEl.innerText = score;

    overlay.style.display = "none";

    clearInterval(game);

    game = setInterval(draw, speed);
}

function draw(){

    ctx.fillStyle = "#9bbc0f";
    ctx.fillRect(0,0,canvas.width,canvas.height);

    for(let i=0;i<snake.length;i++){

        ctx.fillStyle = i === 0 ? "#1a1a1a" : "#2f2f2f";

        ctx.shadowBlur = 10;
        ctx.shadowColor = "#dfff7b";

        ctx.fillRect(
            snake[i].x,
            snake[i].y,
            box,
            box
        );
    }

    ctx.fillStyle = "#ffd800";

    ctx.beginPath();

    ctx.arc(
        food.x + 8,
        food.y + 8,
        7,
        0,
        Math.PI*2
    );

    ctx.fill();

    let snakeX = snake[0].x;
    let snakeY = snake[0].y;

    if(direction === "LEFT") snakeX -= box;
    if(direction === "UP") snakeY -= box;
    if(direction === "RIGHT") snakeX += box;
    if(direction === "DOWN") snakeY += box;

    if(
        snakeX < 0 ||
        snakeY < 0 ||
        snakeX >= canvas.width ||
        snakeY >= canvas.height ||
        collision(snakeX,snakeY,snake)
    ){
        gameOver();
        return;
    }

    if(snakeX === food.x && snakeY === food.y){

        score++;
        scoreEl.innerText = score;

        if(score > highScore){
            highScore = score;
            localStorage.setItem("snakeHigh", highScore);
            highEl.innerText = highScore;
        }

        food = {
            x:Math.floor(Math.random()*19+1)*box,
            y:Math.floor(Math.random()*19+1)*box
        };

    }else{
        snake.pop();
    }

    const newHead = {
        x:snakeX,
        y:snakeY
    };

    snake.unshift(newHead);
}

function collision(x,y,array){

    for(let i=0;i<array.length;i++){

        if(x === array[i].x && y === array[i].y){
            return true;
        }
    }

    return false;
}

function gameOver(){

    clearInterval(game);

    overlay.style.display = "flex";

    overlay.innerHTML = `
        <h1>GAME OVER</h1>
        <p>Press Start</p>
    `;
}

document.addEventListener("keydown", e=>{

    if(e.key === "ArrowLeft" && direction !== "RIGHT"){
        direction = "LEFT";
    }

    if(e.key === "ArrowUp" && direction !== "DOWN"){
        direction = "UP";
    }

    if(e.key === "ArrowRight" && direction !== "LEFT"){
        direction = "RIGHT";
    }

    if(e.key === "ArrowDown" && direction !== "UP"){
        direction = "DOWN";
    }
});

document.getElementById("left").onclick = ()=>{
    if(direction !== "RIGHT"){
        direction = "LEFT";
    }
};

document.getElementById("right").onclick = ()=>{
    if(direction !== "LEFT"){
        direction = "RIGHT";
    }
};

document.getElementById("up").onclick = ()=>{
    if(direction !== "DOWN"){
        direction = "UP";
    }
};

document.getElementById("down").onclick = ()=>{
    if(direction !== "UP"){
        direction = "DOWN";
    }
};

document.getElementById("start").onclick = ()=>{
    initGame();
};

document.querySelectorAll(".mode-btn").forEach(btn=>{

    btn.onclick = ()=>{

        document.querySelectorAll(".mode-btn")
        .forEach(b=>b.classList.remove("active"));

        btn.classList.add("active");

        const mode = btn.dataset.mode;

        if(mode === "classic"){
            speed = 120;
            speedText.innerText = "Normal";
        }

        if(mode === "holo"){
            speed = 90;
            speedText.innerText = "Fast";
        }

        if(mode === "speed"){
            speed = 60;
            speedText.innerText = "Extreme";
        }

        initGame();
    };
});