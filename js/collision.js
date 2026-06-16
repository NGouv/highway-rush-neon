function checkCollisions(){

    checkEnemyCollision();

    checkCollectibleCollision();

}

function checkEnemyCollision(){
    const player = document.getElementById("player");
    if (!player || !game.running) return;

    const playerRect = player.getBoundingClientRect();

    for (let i = enemies.length - 1; i >= 0; i--) {
        const enemy = enemies[i];
        if (!enemy.el) continue;

        const enemyRect = enemy.el.getBoundingClientRect();

        const collides =
            playerRect.left < enemyRect.right &&
            playerRect.right > enemyRect.left &&
            playerRect.top < enemyRect.bottom &&
            playerRect.bottom > enemyRect.top;

        if (collides) {
            if (enemy.el && enemy.el.remove) {
                enemy.el.remove();
            }
            enemies.splice(i, 1);

            if (!player.classList.contains("damage")) {
                player.classList.add("damage");
                player.addEventListener("animationend", function handleDamageAnimation() {
                    player.classList.remove("damage");
                    player.removeEventListener("animationend", handleDamageAnimation);
                });
            }

            game.lives -= 1;
            console.log("[DEBUG] Colisão! Lives:", game.lives);
            if (game.lives <= 0) {
                game.lives = 0;
                game.stop();
                console.log("[DEBUG] Game Over acionado!");
                if (typeof window.showGameOver === "function") {
                    window.showGameOver();
                } else {
                    console.log("[ERRO] window.showGameOver não é função!");
                }
            }
            break;
        }
    }
}

function checkCollectibleCollision(){

}