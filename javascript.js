
//creating global variables to keep track of the score.

let humanScore = 0 ;
let computerScore = 0;
//getting the computer to make random choice

function getComputerChoice (){
    let choice = Math.random();
    if (choice <= 0.35){
        return ("Rock");
    }
    else if (choice <= 0.70)  {
        return ("Paper");
    }
    else {
        return ("Scissor")
    }
}

// console.log(getComputerChoice());

//getting the user input

//constructing user interface prompt message



function getHumanChoice(){
    let userChoice = window.prompt()
    // console.log(userChoice)

    if (userChoice === null ){
        return ("try again");
    }
    
    else if (userChoice.toLowerCase()=== "paper"){
        return ("Paper");

    }
    else if (userChoice.toLowerCase()==="rock"){
        return ("Rock");
    }

    else {
        return ("Scissor");
    }
}
//  console.log(getHumanChoice());


function playRround(x,y){

    if (x===y){
        return("try again")
    }


    else if (x==="Rock"&& y==="Paper"){
            //  m = computerScore +1
            return ("computer wins")
    }
    else if (x==="Rock"&& y==="Scissor"){
            //  z = humanScore+1
            return ("User wins")
    }
    else if (x==="Paper"&& y==="Scissor"){
            //  m = computerScore +1
            return ("computer wins")
    }
    else if (x==="Paper" && y==="Rock"){
            //  z = humanScore+1
            return ("User wins")
    }
    else if (x==="Scissor"&& y==="Rock"){
            //  m = computerScore +1
            return ("computer wins")
    }
    else  {
            //  z = humanScore+1
            return ("User wins")
    }
}
const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();
console.log(humanSelection,computerSelection);

console.log(playRround(humanSelection,computerSelection))
