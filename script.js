let userscore = 0;
let compscore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorepara = document.querySelector("#user-score");
const compScorepara = document.querySelector("#comp-score");

const gencompchoice = () => {
    const options = ["rock", "paper", "scissor"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
    //rock paper scissor
};
const drawGame = () => {
    console.log("GAME WAS DRAW ");
    msg.innerText = "Game is DRAW .Play Again";
    msg.style.backgroundColor = "#081b31";
};
const showWinner = (userwin, UserChoice, compChoice) => {
    if (userwin) {
        userscore++;
        userScorepara.innerText = userscore;
        //console.log("You WON");
        msg.innerText = `You Win! Your ${UserChoice} Beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    } else {
        compscore++;
        compScorepara.innerText = compscore;
        //console.log("You Lose");
        msg.innerText = msg.innerText = `You Lose! ${compChoice} Beats Your ${UserChoice}`;
        msg.style.backgroundColor = "red";
    }
};
const playGame = (UserChoice) => {
    //  console.log("UserChoice =", UserChoice);
    //comp choice
    const compChoice = gencompchoice();
    // console.log("CompChoice =", compChoice);

    if (UserChoice === compChoice) {
        //drawGame
        drawGame();
    } else {
        let userwin = true;
        if (UserChoice === "rock") {
            //paper, scissor
            userwin = compChoice === "paper" ? false : true;

        } else if (UserChoice === "paper") {
            //rock, scissor
            userwin = compChoice === "scissor" ? false : true;
        } else {
            //rock, paper
            userwin = compChoice === "rock" ? false : true;
        }
        showWinner(userwin, UserChoice, compChoice);
    }
};
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const UserChoice = choice.getAttribute("id");
        // console.log("Choice Was Clicked", UserChoice);
        playGame(UserChoice);
    });
});