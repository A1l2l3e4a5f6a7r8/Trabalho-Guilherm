const cards = document.querySelectorAll('.card');
const attemptsElement = document.getElementById('attempts');
const matchesElement = document.getElementById('matches');
const timerElement = document.getElementById('timer');
const victoryScreen = document.getElementById('victoryScreen');
const finalTime = document.getElementById('finalTime');

let firstCard = null;
let secondCard = null;
let lockBoard = false;

let attempts = 0;
let matches = 0;

let seconds = 0;

const timer = setInterval(() => {
    seconds++;

    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;

    timerElement.textContent =
        `${String(minutes).padStart(2,'0')}:${String(secs).padStart(2,'0')}`;
}, 1000);

/* Embaralhar cartas */
function shuffleCards() {

    const board = document.getElementById('gameBoard');

    const cardsArray = Array.from(cards);

    cardsArray.sort(() => Math.random() - 0.5);

    cardsArray.forEach(card => board.appendChild(card));
}

shuffleCards();

/* Clique na carta */
cards.forEach(card => {

    card.addEventListener('click', () => {

        if(lockBoard) return;

        if(card === firstCard) return;

        card.classList.add('flipped');

        if(!firstCard){
            firstCard = card;
            return;
        }

        secondCard = card;

        attempts++;
        attemptsElement.textContent = attempts;

        checkMatch();
    });

});


function checkMatch(){

    const img1 = firstCard.querySelector('img').src;
    const img2 = secondCard.querySelector('img').src;

    if(img1 === img2){

        firstCard.classList.add('matched');
        secondCard.classList.add('matched');

        firstCard.style.pointerEvents = "none";
        secondCard.style.pointerEvents = "none";

        matches++;
        matchesElement.textContent = matches;

        resetTurn();

        if(matches === 8){

            clearInterval(timer);

            victoryScreen.style.display = "flex";

            finalTime.textContent =
                `Tempo: ${timerElement.textContent}`;
        }

    }else{

        lockBoard = true;

        setTimeout(() => {

            firstCard.classList.remove('flipped');
            secondCard.classList.remove('flipped');

            resetTurn();

        }, 1000);
    }
}

function resetTurn(){
    firstCard = null;
    secondCard = null;
    lockBoard = false;
}



if(matches === 8){
    victoryScreen.style.display = "flex";
    
    document.body.style.animation = "rainbow 2s infinite";
}

function restartGame() {
    location.reload();
}

const musica = document.getElementById("musica");

document.addEventListener("click", () => {
    musica.play();
}, { once: true });
