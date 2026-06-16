const enemies = [];

const lanes = [60, 180, 300];
let lastEnemySpawn = 0;
const baseSpawnInterval = 1200;
const minSpawnInterval = 650;

function getEnemySpawnInterval() {
    return Math.max(minSpawnInterval, baseSpawnInterval - (game.level - 1) * 150);
}

function resetEnemySpawner() {
    lastEnemySpawn = performance.now();
}

function processEnemySpawner(timestamp) {
    if (!game.running) {
        return;
    }

    if (timestamp - lastEnemySpawn > getEnemySpawnInterval()) {
        const primaryLane = spawnEnemy();
        lastEnemySpawn = timestamp;

        const minimumScoreForTwo = 100;
        if (game.score >= minimumScoreForTwo) {
            const extraChance = Math.min(0.25, 0.05 + (game.score - minimumScoreForTwo) * 0.00015);
            if (Math.random() < extraChance) {
                const extraLane = getDifferentLane(primaryLane);
                spawnEnemy(extraLane);
            }
        }
    }
}

function getDifferentLane(currentLane) {
    const available = [0, 1, 2].filter(lane => lane !== currentLane);
    return available[Math.floor(Math.random() * available.length)];
}

function spawnEnemy(requestedLane) {
    const enemy = document.createElement("div");
    enemy.classList.add("enemy");

    const lane = Number.isInteger(requestedLane) ? requestedLane : Math.floor(Math.random() * 3);
    enemy.dataset.lane = lane;

    enemy.style.left = lanes[lane] + "px";
    enemy.style.top = "-120px";
    enemy.style.display = "block";

    const container = document.getElementById("enemiesContainer");
    if (container) {
        container.appendChild(enemy);
        console.log("[DEBUG] spawnEnemy: criado na pista", lane);
    } else {
        console.log("[ERRO] spawnEnemy: enemiesContainer não encontrado");
    }

    enemies.push({
        el: enemy,
        lane: lane,
        y: -120
    });

    return lane;
}

function updateEnemies() {
    const road = document.getElementById("road");
    const roadHeight = road ? road.clientHeight : window.innerHeight;

    for (let i = enemies.length - 1; i >= 0; i--) {
        const enemy = enemies[i];

        enemy.y += game.speed;
        enemy.el.style.top = enemy.y + "px";

        if (enemy.y > roadHeight) {
            enemy.el.remove();
            enemies.splice(i, 1);
            game.score += 10;
        }
    }
}

function clearEnemies() {
    enemies.forEach(enemy => {
        if (enemy.el && enemy.el.remove) {
            enemy.el.remove();
        }
    });
    enemies.length = 0;
}

