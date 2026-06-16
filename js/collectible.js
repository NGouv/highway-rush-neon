const collectibles = [];

function spawnCoin(){

    collectibles.push({

        type:"coin",

        lane:
        Math.floor(
            Math.random()*3
        ),

        y:-50

    });

}

function updateCollectibles(){

    collectibles.forEach(item=>{

        item.y += game.speed;

    });

}