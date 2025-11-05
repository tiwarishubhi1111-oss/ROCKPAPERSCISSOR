let userChoice = 0;
let cmpChoice = 0;
 let userWin = true;
 let usscore=document.querySelector("#us");
 let compsore=document.querySelector("#cs");
const choice = document.querySelectorAll(".oo");
const generate = () => {
    let select = ["Stone", "Paper", "Scissor"];
    let n = Math.floor(Math.random() * 3);
    return select[n];

};

const winner = (userWin) =>
{
     console.log("Inside winner function, userWin is:", userWin);
    if(userWin)
    {
        console.log("User has won");
        userChoice=userChoice+1;
        usscore.innerText=userChoice;
    }
    else{
        console.log("Computer has won");
        cmpChoice=cmpChoice+1;
        compsore.innerText=cmpChoice;
    }

};
const playGame = (ids) => {

    console.log("User Choicce : ", ids);
    compChoice = generate();
    console.log(compChoice);
    if (ids === compChoice) {
        console.log("Game is a draw");
    }
    else if (ids === "Stone") {
       
        userWin = compChoice === "Paper" ? false : true;
        winner(userWin);
    }
    else if (ids === "Paper") {
       
        userWin = compChoice === "Scissor" ? false : true;
        winner(userWin); 
    }
    else if (ids === "Scissor") {
        
        userWin = compChoice === "Stone" ? false : true;
        winner(userWin);
    }

};
choice.forEach((oo) => {
    oo.addEventListener("click", () => {
        const ids = oo.getAttribute("id");
        playGame(ids);

    });


});