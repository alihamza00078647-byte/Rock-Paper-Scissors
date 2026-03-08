// Select Items
const container = document.querySelector('.container');
const bars = document.querySelector(".bars");
const hambarger = document.querySelector('.hambarger');
const colorChanger = document.querySelector('.change');
const imageContainer = document.querySelector('.image-container');
const result = document.querySelector('.result');
const reset = document.querySelector('.reset');
const iconBackgroundColor = document.querySelector('.navbar span');
const trophy = document.querySelector('.trophy');
const crossbtn = document.querySelector('.cross-btn');

// Audio Music Play.
const sounds = {
    clickSound : 'Mp3/mixkit-long-pop-2358.wav',
    backgroundMusic : 'Mp3/mixkit-love-787.mp3',
    WinnerSound : 'Mp3/mixkit-fantasy-game-success-notification-270.wav',
    loserSound : 'Mp3/mixkit-sad-game-over-trombone-471.wav'
};

const AudioEle = new Audio('Mp3/mixkit-long-pop-2358.wav');


// Generate the Random Choice.
const choices = ["rock", "paper", "scissors"];

const randomNum = () => {
    const computerChoice = Math.floor(Math.random() * 3);
    // console.log(computerChoice);
    return computerChoice;
}


// Variable of userChoices 
let computerChoice = "";
let userChoice = "";
let userScore = 0;
let computerScore = 0;
let clearFireWork = 0;


// Function Will trigger particles at winnig Game. 
const celebrateParticles = () => {
    party.confetti(document.body, {
        // Number Of Particles
        count: 120,
        size: 1.2,
        // Shapes (circle, square) both can add
        shapes: 'circle'
    });
}

// Bar Slide & show hide.
bars.addEventListener('click', (e) => {

    if (hambarger.classList.contains('hid')) {
        hambarger.classList.remove('hid');
        bars.style.transform = `translateX(0%)`;
        bars.classList.add('fa-bars');
        bars.classList.remove('fa-x');

    } else {
        hambarger.classList.add('hid');
        bars.style.transform = `translateX(${(100) * 12}%)`;
        bars.classList.remove('fa-bars');
        bars.classList.add('fa-x');
    }
});

// Background Color Will Change.
colorChanger.addEventListener('click', (e) => {
    if (e.target.classList.contains('fa-sun')) {
        e.target.classList.add('fa-moon');
        e.target.classList.remove('fa-sun');
        container.style.backgroundColor = 'black';
        container.style.color = 'white';
        // Change Btn Color
        reset.style.backgroundColor = 'white';
        reset.style.color = 'black';
        // Icon Background Color 
        iconBackgroundColor.classList.remove('day-icon-bg');
        iconBackgroundColor.classList.add('night-icon-bg');

    } else {
        e.target.classList.remove('fa-moon');
        e.target.classList.add('fa-sun');
        container.style.backgroundColor = 'white';
        container.style.color = 'black';
        // Reset Btn Color
        reset.style.backgroundColor = 'black';
        reset.style.color = 'white';
        // Icon Background Color
        iconBackgroundColor.classList.remove('night-icon-bg');
        iconBackgroundColor.classList.add('day-icon-bg');
    }
});


// Add Event On Parent & choose The loser or winner
imageContainer.addEventListener('click', (e) => {
    
    // Click Sound
    AudioEle.src = sounds.clickSound;
    AudioEle.play();

    computerChoice = choices[randomNum()];

    if (e.target.src.includes('rock')) {
        userChoice = "rock";
        if (computerChoice == 'rock' && userChoice == 'rock') {
            result.innerText = 'Its A Draw';
            result.style.backgroundColor = '#efcb1aff';

        } else if (computerChoice == 'paper' && userChoice == 'rock') {
            result.innerText = `${computerChoice} beats ${userChoice}. You Lose!`;
            result.style.backgroundColor = '#F64740';
            computerScore++;
        } else {
            result.innerText = `${userChoice} beats ${computerChoice} You Won. Congratulations`;
            result.style.backgroundColor = '#02C39A';
            userScore++;
            // celebrateParticles();
        }
    }

    else if (e.target.src.includes('paper')) {
        userChoice = "paper";
        if (computerChoice == 'rock' && userChoice == 'paper') {
            result.innerText = `${userChoice} beats ${computerChoice}! You Won.`;
            result.style.backgroundColor = '#02C39A';
            // celebrateParticles();
            userScore++;
        } else if (computerChoice == 'paper' && userChoice == 'paper') {
            result.innerText = 'Its A Draw';
            result.style.backgroundColor = '#efcb1aff';
        } else {
            result.innerText = `${computerChoice} beats ${userChoice}. You Lose!`;
            result.style.backgroundColor = '#F64740';
            computerScore++;

        }
    }

    else if (e.target.src.includes('scissors')) {
        userChoice = 'scissors';

        if (computerChoice == 'scissors' && userChoice == 'scissors') {
            result.innerText = 'Its A Draw';
            result.style.backgroundColor = '#efcb1aff';

        } else if (computerChoice == 'paper' && userChoice == 'scissors') {
            result.innerText = `${userChoice} beats ${computerChoice}. You Won`;
            result.style.backgroundColor = '#02C39A';
            userScore++;
            // celebrateParticles();

        } else {
            result.innerText = `${computerChoice} beats ${userChoice}. You Lose!`;
            result.style.backgroundColor = '#F64740';
            computerScore++;
        }
    }

    // Reset userChoice Set Score in HTML.

    userChoice = "";
    document.querySelector('.user-score').innerText = userScore;
    document.querySelector('.comp-score').innerText = computerScore;
    // Trigger at Score 10.
    checkScoreTen();
});


// Reset The Game Through Button
reset.addEventListener('click', () => {
    resetGame();
});


// Reset Game 
const resetGame = () => {
    userScore = 0;
    computerScore = 0;
    document.querySelector('.user-score').innerText = userScore;
    document.querySelector('.comp-score').innerText = computerScore;
    result.innerText = 'Results Will Show here!';
    result.style.backgroundColor = '#477998';
}


const checkScoreTen = () => {
    if (userScore === 10) {
        // Winner Logic Here.

        // Sound Play Here
        AudioEle.src = "";
        AudioEle.src = sounds.WinnerSound;
        AudioEle.play();

        container.children[0].classList.add('overlay');
        trophy.classList.remove('fa-thumbs-down');
        trophy.classList.add('fa-trophy');
        crossbtn.style.visibility = 'visible';
        trophy.style.visibility = 'visible';
        WinningParty();
        resetGame();
        // body Disabled
    }

    if (computerScore === 10) {
        // Loser Logic Here.

        // Sound Music
        AudioEle.src = "";
        AudioEle.src = sounds.loserSound;
        AudioEle.play();

        container.children[0].classList.add('overlay');
        trophy.classList.add('fa-thumbs-down');
        trophy.classList.remove('fa-trophy');
        crossbtn.style.visibility = 'visible';
        trophy.style.visibility = 'visible';
        resetGame();
        // body Disabled

    }
}


// Trigger As Score Reaches Ten.
function WinningParty() {
    let timer;

    // start internal until statements remains True. 
    timer = setInterval(() => {
        clearFireWork++;
        if (clearFireWork < 5) {
            celebrateParticles();
        } else {
            clearInterval(timer);
            return;
        }
    }, 800);
}

crossbtn.addEventListener('click', () => {
    container.children[0].classList.remove('overlay');
    trophy.style.visibility = 'hidden';
    crossbtn.style.visibility = 'hidden';
});

colorChanger.addEventListener('mouseenter', () =>{

});