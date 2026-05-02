let homePoints = 0
let awayPoints = 0

let homePointsEl = document.getElementById("home-points")
let awayPointsEl = document.getElementById("away-points")

function add1Home() {
    homePointsEl.textContent = homePoints += 1
}

function add2Home() {
    homePointsEl.textContent = homePoints += 2
}

function add3Home() {
    homePointsEl.textContent = homePoints += 3
}

function add1Away() {
    awayPointsEl.textContent = awayPoints += 1
}

function add2Away() {
    awayPointsEl.textContent = awayPoints += 2
}

function add3Away() {
    awayPointsEl.textContent = awayPoints += 3
}

function resetPoints() {
    homePoints = 0
    awayPoints = 0
    homePointsEl.textContent = 0
    awayPointsEl.textContent = 0
}