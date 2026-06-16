const game = {

    running: false,

    score: 0,

    lives: 3,

    level: 1,

    speed: 6,

    baseSpeed: 6,

    roadOffset: 0,

    startTime: 0,

    start() {
        this.running = true;
        this.roadOffset = 0;
        this.score = 0;
        this.lives = 3;
        this.level = 1;
        this.startTime = performance.now();
        this.speed = this.baseSpeed;
        this.resetEnemies();
        if (typeof resetEnemySpawner === "function") {
            resetEnemySpawner();
        }
        if (typeof spawnEnemy === "function") {
            spawnEnemy();
        }
    },

    stop() {
        this.running = false;
    },

    resetEnemies() {
        if (typeof clearEnemies === "function") {
            clearEnemies();
        }
    },

    update() {
        if (!this.running) {
            return;
        }

        const elapsed = (performance.now() - this.startTime) / 1000;
        const speedMultiplier = Math.floor(elapsed / 10) + 1;
        this.speed = this.baseSpeed + (speedMultiplier - 1) * 1.5;

        this.roadOffset += this.speed;

        const road = document.getElementById("road");
        if (road) {
            road.style.backgroundPositionY = this.roadOffset + "px";
        }

        const lanes = document.querySelectorAll(".lane");
        lanes.forEach(lane => {
            lane.style.backgroundPositionY = this.roadOffset + "px";
        });

        updatePlayer();
        processEnemySpawner(performance.now());
        updateEnemies();
        checkCollisions();
        updateLevel();
        updateUI();
    }

};

function gameLoop(){
    game.update();
    requestAnimationFrame(gameLoop);
}

gameLoop();