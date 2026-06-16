function updateLevel(){

    if(game.score > 1000){

        game.level = 2;

        game.speed = 8;

    }

    if(game.score > 3000){

        game.level = 3;

        game.speed = 10;

    }

    if(game.score > 6000){

        game.level = 4;

        game.speed = 12;

    }

}