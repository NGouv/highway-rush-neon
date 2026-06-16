const player = {
    lane: 1,
    lanes: [60, 180, 300]
};

function updatePlayer() {

    const car = document.getElementById("player");

    if (!car) return;

    car.style.left =
        player.lanes[player.lane] + "px";
}

document.addEventListener("keydown", (e) => {

    if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") {

        if (player.lane > 0) {

            player.lane--;

            updatePlayer();
        }
    }

    if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") {

        if (player.lane < 2) {

            player.lane++;

            updatePlayer();
        }
    }
});
