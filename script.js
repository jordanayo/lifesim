document.addEventListener('keydown', () => {
  const bgMusic = document.getElementById('soundtrack');
  if (bgMusic.paused) {
    bgMusic.volume = 0.5;
    bgMusic.play();
  }
}, { once: true });


const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
let lives = 3;
let animationId;
let difficultyTimer = 0;
let spawnTimer = 0;
let flashScreen = false;
let flashTimer = 0;
const playerImage = new Image();
playerImage.src = 'player.png';
const soloImage = new Image();
soloImage.src = 'solo.png';
const player = {
	x: canvas.width / 2,
	y: canvas.height - 50,
	width: 40,
	height: 40,
	speed: 5
};
const keys = {
	left: false,
	right: false
};
const meteors = [];
for (let i = 0; i < 5; i++){
	meteors.push({
		x: Math.random() * (canvas.width - 20),
		y: -Math.random() * 300,
		width: 20,
		height: 20,
		speed: 3
	});
}

document.addEventListener('keydown', (e) => {
	if (e.key === 'ArrowLeft' || e.key === 'a') keys.left = true;
	if (e.key === 'ArrowRight' || e.key === 'd') keys.right = true;
});

document.addEventListener('keyup', (e) => {
	if (e.key === 'ArrowLeft' || e.key === 'a') keys.left = false;
	if (e.key === 'ArrowRight' || e.key === 'd') keys.right = false;
});

document.addEventListener('keydown', (e) => {
	if (lives <=0) resetGame();
});

function drawPlayer() {
	ctx.fillStyle = '#7be3ff';
	ctx.drawImage(playerImage, player.x, player.y, player.width, player.height);
}
function updatePlayer() {
	if (keys.left && player.x > 0) player.x -= player.speed;
	if (keys.right && player.x + player.width < canvas.width) player.x += player.speed;
}

function drawMeteor() {
	meteors.forEach(meteor => {
		ctx.fillStyle = '#36240C';
		ctx.drawImage(soloImage, meteor.x, meteor.y, meteor.width, meteor.height);
	});
}
function updateMeteor() {
	meteors.forEach(meteor => {
		meteor.y += meteor.speed;
		meteor.speed = 3 + difficultyTimer * 0.1;
		
		if (meteor.y > canvas.height) {
			meteor.y = -meteor.height;
			meteor.x = Math.random() * (canvas.width - meteor.width);
		}
	});
}
function spawnMeteor() {
	meteors.push({
		x: Math.random() * (canvas.width - 30),
		y: -30,
		width: 20,
		height: 20,
		speed: 3 + difficultyTimer * 0.1
	});
	spawnTimer = 0;
}

function drawGameOver() {
		ctx.fillStyle = 'black';
		ctx.fillRect(0, 0, canvas.width, canvas.height);
		ctx.fillStyle = 'white';
		ctx.font = '48px Arial';
		ctx.textAlign = 'center';
		ctx.fillText('Too many solo buttons!', canvas.width / 2, canvas.height / 2);
		ctx.fillStyle = 'white';
		ctx.font = '32px Arial';
		ctx.textAlign = 'center';
		ctx.fillText('Shoulda deathswiped smh', canvas.width / 2, canvas.height / 2 + 40);
}
function resetGame(){
	lives = 3;
	player.x = canvas.width / 2;
	meteors.length = 0;
	for (let i = 0; i < 5; i++){
		meteors.push({
			x: Math.random() * (canvas.width - 30),
			y: -Math.random() * 300,
			width: 20,
			height: 20,
			speed: 3
		});
	}

	flashScreen = false;
	flashTimer = 0;
	difficultyTimer = 0;
	spawnTimer = 0;
	gameLoop();
}
function drawLives(){
	ctx.fillStyle = 'white';
	ctx.font = '24px Arial';
	ctx.textAlign = 'left';
	ctx.fillText('Lives: ' + lives, 20, 30);
}
function drawFlash() {
	if (flashScreen) {
		ctx.fillStyle = 'rgba(255,255,255,0.5)';
		ctx.fillRect(0,0,canvas.width,canvas.height);
		flashTimer--;
		if (flashTimer <= 0) flashScreen = false;
	} else{
		ctx.clearRect(0,0,canvas.width,canvas.height);
	}
}

function checkCollision() {
	meteors.forEach(meteor => {
		if (player.x < meteor.x + meteor.width &&
			player.x + player.width > meteor.x &&
			player.y < meteor.y + meteor.height &&
			player.y + player.height > meteor.y
			) {
				lives--;
				flashScreen = true;
				flashTimer = 5;
				meteor.y = -meteor.height;
				meteor.x = Math.random() * (canvas.width - meteor.width);
			}
	});
		if (lives <= 0) {
			drawGameOver();
			cancelAnimationFrame(animationId);
		}
}


function draw(){
	ctx.clearRect(0,0, canvas.width, canvas.height);
	drawFlash();
	drawPlayer();
	drawMeteor();
	drawLives();
}

function gameLoop(){
	difficultyTimer += 1 / 60;
	spawnTimer += 1 / 60;
	if (lives > 0) {
	if (spawnTimer >= 5) {
		spawnMeteor();
	}
	updatePlayer();
	updateMeteor();
	checkCollision();
	draw();
	animationId = requestAnimationFrame(gameLoop);
	} else {
	drawGameOver();
	}
}
gameLoop();

