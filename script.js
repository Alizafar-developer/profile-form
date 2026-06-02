let userscore = 0;
let computerscore = 0;

const userScorepara = document.querySelector("#user-score");
const computerScorepara = document.querySelector("#computer-score");
const choices = document.querySelectorAll('.choice');
const msg = document.querySelector('.msg');

const computerScore = () => {
    const options = ['rock', 'paper', 'scissors'];
    const randomIndex = Math.floor(Math.random() * options.length);
    return options[randomIndex];
};

const gamedraw = () => {
    msg.textContent = "GAME WAS A DRAW!";
    msg.style.color = "white";
    msg.style.backgroundColor = "blue";
    msg.style.fontSize = "1.5rem";
};



const playgame = (userchoice) => {
    console.log("user choice = ", userchoice);
    const computerchoice = computerScore();
    console.log("computer choice = ", computerchoice);
    if (userchoice === 'rock' && computerchoice === 'scissors' || userchoice === 'paper' && computerchoice === 'rock' || userchoice === 'scissors' && computerchoice === 'paper'){
        userscore++;
        userScorepara.textContent = userscore;  
        msg.textContent = `you win! yours ${userchoice} Beats ${computerchoice}`;
        msg.style.color = "white";
        msg.style.backgroundColor = "green";
        msg.style.fontSize = "1.5rem";
    } else if (userchoice === computerchoice) {
        gamedraw();
    } else {
        computerscore++;
        computerScorepara.textContent = computerscore;
        msg.textContent = `you lose! yours ${userchoice} Loses to ${computerchoice}`;
        msg.style.color = "white";
        msg.style.backgroundColor = "red";
        msg.style.fontSize = "1.5rem";
    }
};

choices.forEach(choice => {
    choice.addEventListener('click', () => {
        const userChoice = choice.getAttribute('id');
        playgame(userChoice);
    });
});

