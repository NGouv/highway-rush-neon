function saveRecord(){
    const record = Math.max(game.score, getRecord());
    localStorage.setItem("record", record);
}

function getRecord(){
    const stored = parseInt(localStorage.getItem("record"), 10);
    return Number.isFinite(stored) ? stored : 0;
}
