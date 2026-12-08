var canvas = document.getElementById("game");
var ctx = canvas.getContext("2d");
var dpr = window.devicePixelRatio || 2;
canvas.width = 400 * dpr;
canvas.height = 600 * dpr;
ctx.scale(dpr, dor);
var starY = 80;
var starX = 200;
var score = 0;
var lives = 3;
var gameOver = false;
var started = false; //игра еще не начата
var fallSpeed = 3; //скорость падения

//картинки
var heroImg = new Image();
var starImg = new Image();
var bgImg = new Image();
var imagesReady = 0; //сколько картинок загрузилось
function imageLoaded(){
	imagesReady = imagesReady + 1;
}
heroImg.onload = imageLoaded;
starImg.onload = imageLoaded;
bgImg.onload = imageLoaded;
heroImg.src = "hero.png";
starImg.src = "star.png";
bgImg.src = "background.png";

//позиция персонажа
var heroX = 180;
var heroY = 520;

//следим за пальцем мышкой
function moveHero(event) {
	var rect = canvas.getBoundingClientRect();
	var scaleX = canvas.width / rect.width;
	heroX = (event.clientX - rect.left) * scaleX - 20; //-20, чтобы палец был над центром персонажа
	if (heroX < 0) heroX = 0;
	if (heroX > 360) heroX = 360;
}
canvas.addEventListener("pointerdown", moveHero);
canvas.addEventListener("pointermove", moveHero);

function draw() {

	if (imagesReady <3){
	requestAnimationFrame(draw);
	return; //картинки еще грузятся - рисовать пока нечего
	}

	if (!started){
		//заливаем фон
		ctx.drawImage(bgImg, 0, 0, 400, 600);
		//пишем заставку
		ctx.fillStyle = "#ffffff";
		ctx.textAlign = "center";
		ctx.font = "30px GameFont";
		ctx.fillText("Собери звездочки", 200, 250);
		ctx.font = "20px GameFont";
		ctx.fillText("Кликни, чтобы начать игру", 200, 310);
		ctx.textAlign = "left";
		requestAnimationFrame(draw); //перерисовываем - шрифт мог еще не загрузиться
		return; //ждем клика - игра стоит
	}

	if (gameOver) {

		// заливаем фон
		ctx.drawImage(bgImg, 0, 0, 400, 600);

		//пишем надписи
		ctx.fillStyle = "#ffffff";
		ctx.textAlign = "center"; //все надписи центрируем
		ctx.font = "25px GameFont";
		ctx.fillText ("Игра окончена!", 200, 250);
		ctx.font = "20px GameFont";
		ctx.fillText("Счет: " + score, 200, 300);
		ctx.fillText("Кликни, чтобы сыграть ещё", 200, 350);
		ctx.textAlign = "left"; //возвращаем как было
		return; //выходим - игру заморозили
		}

	//рисуем фон - каждый кадр
	ctx.drawImage(bgImg, 0, 0, 400, 600);

	//счёт и жизни
	ctx.fillStyle = "#ffffff";
	ctx.font = "20px GameFont";
	ctx.fillText("Счёт: " + score, 10, 30);
	ctx.fillText("Жизни: " + lives, 10, 60);
	
	//персонаж - синий прямоугольник внизу
	ctx.drawImage(heroImg, heroX, heroY, 40, 40);
	
	//"звездочка" - желтый квадрат
	ctx.drawImage(starImg, starX, starY, 20, 20);
	
	
	starY = starY + fallSpeed; //падает, с каждым разом быстрее
	
	
	
	//проверяем столкновение звезды и персонажа
	if (starY + 20 > heroY &&
		starY < heroY + 40 &&
		starX + 20 > heroX &&
		starX < heroX + 40) {
			score = score + 1; //поймали!
			if (fallSpeed < 15) {
				fallSpeed = fallSpeed + 0.3; //ускоряем, но не быстрее 12
			}
			
			//звезда снова сверху, в новом месте
			starY = 80;
			starX = Math.random() * 380;
		}
		
		//если звезда упала мимо - минус жизнь
	if (starY > 600) {
		lives = lives - 1;
		starY = 80;
		starX = Math.random() * 380;

			if (lives <= 0) {
				gameOver = true; //жизни кончились
				}
	}
	
	requestAnimationFrame(draw); //рисуем снова и снова
}
requestAnimationFrame(draw);

canvas.addEventListener("click", function (){
	if (!started) {
		//первый запуск
		started = true;
	}
	else if (gameOver){
		//перезапуск после проигрыша
		score = 0;
		lives = 3;
		fallSpeed = 3;
		gameOver = false;
		starY = 80;
		starX = Math.random()*380;
		requestAnimationFrame(draw);
	}
});