function updateUI(){

    const scoreEl = document.getElementById("score");
    if (scoreEl) {
        scoreEl.innerText = "SCORE: " + game.score;
    }

    const livesEl = document.getElementById("lives");
    if (livesEl) {
        livesEl.innerText = "❤️ " + game.lives;
    }

    const levelEl = document.getElementById("level");
    if (levelEl) {
        levelEl.innerText = "LEVEL: " + game.level;
    }

    const recordEl = document.getElementById("record");
    if (recordEl) {
        recordEl.innerText = "RECORDE: " + getRecord();
    }

}

window.showGameOver = function(){
    console.log("[DEBUG] showGameOver chamado - lives:", game.lives);
    saveRecord();

    const finalScore = document.getElementById("finalScore");
    const bestScore = document.getElementById("bestScore");

    if (finalScore) {
        finalScore.innerText = "SCORE: " + game.score;
    }

    if (bestScore) {
        bestScore.innerText = "RECORDE: " + getRecord();
    }

    const gameOverDiv = document.getElementById("gameOver");
    if (gameOverDiv) {
        console.log("[DEBUG] gameOver div encontrado, mostrando");
        gameOverDiv.style.display = "flex";
    } else {
        console.log("[ERRO] gameOver div NÃO encontrado!");
    }
};


function showGameOver(){
    window.showGameOver();
}

function renderAchievements(){
    const list = document.getElementById("achievementsList");
    list.innerHTML = "";

    if (!achievements || achievements.length === 0) {
        list.innerText = "Nenhuma conquista disponível.";
        return;
    }

    achievements.forEach(item => {
        const row = document.createElement("div");
        row.className = "achievement-item";
        row.innerText = item.name + (item.unlocked ? " ✅" : " 🔒");
        list.appendChild(row);
    });
}

function initUI(){
    const menu = document.getElementById("menu");
    const achievementsPanel = document.getElementById("achievementsPanel");
    const settingsPanel = document.getElementById("settingsPanel");
    const gameOver = document.getElementById("gameOver");

    function showMenu(){
        menu.style.display = "flex";
        achievementsPanel.style.display = "none";
        settingsPanel.style.display = "none";
        gameOver.style.display = "none";
        game.stop();
    }

    function startGame(){
        menu.style.display = "none";
        achievementsPanel.style.display = "none";
        settingsPanel.style.display = "none";
        gameOver.style.display = "none";
        game.score = 0;
        game.lives = 3;
        game.level = 1;
        updateUI();
        game.start();
    }

    document.getElementById("playBtn").addEventListener("click", startGame);
    document.getElementById("restartBtn").addEventListener("click", startGame);
    const backToMenuBtn = document.getElementById("backToMenuBtn");
    if (backToMenuBtn) {
        backToMenuBtn.addEventListener("click", showMenu);
    }

    showMenu();
}

initUI();
