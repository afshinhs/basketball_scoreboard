
let home_score = document.getElementsByClassName("home")[0];
let guest_score = document.getElementsByClassName("guest")[0];

function add1_home() {
   let current = parseInt(home_score.innerText);
   home_score.innerText = current + 1;
}

function add2_home() {
    let current = parseInt(home_score.innerText);
    home_score.innerText = current + 2;
}

function add3_home() {
    let current = parseInt(home_score.innerText);
    home_score.innerText = current + 3;
}

function add1_guest() {
   let current = parseInt(guest_score.innerText);
   guest_score.innerText = current + 1;
}

function add2_guest() {
    let current = parseInt(guest_score.innerText);
    guest_score.innerText = current + 2;
}

function add3_guest() {
    let current = parseInt(guest_score.innerText);
    guest_score.innerText = current + 3;
}