const nitro = {

    value:100,

    active:false

};

function activateNitro(){

    if(nitro.value > 0){

        nitro.active = true;

    }

}

function updateNitro(){

    if(!nitro.active) return;

    nitro.value -= .5;

    if(nitro.value <= 0){

        nitro.active = false;

    }

}