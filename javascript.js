
//creating global variables to keep track of the score.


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


function playRound(x,y){

    if (x===y){
        return("try again")
    }


    else if (x==="Rock"&& y==="Paper"){
            
            return ("computer wins")
    }
    else if (x==="Rock"&& y==="Scissor"){
           
            return ("User wins")
    }
    else if (x==="Paper"&& y==="Scissor"){
            
            return ("computer wins")
    }
    else if (x==="Paper" && y==="Rock"){
           
            return ("User wins")
    }
    else if (x==="Scissor"&& y==="Rock"){
            
            return ("computer wins")
    }
    else  {
            
            return ("User wins")
    }
}
//counting the core;
let humanScore = 0 ;
let computerScore = 0;

for (let trial = 1;trial <= 5;trial++){
    let humanSelection = getHumanChoice();
    let computerSelection = getComputerChoice();
    let result = playRound(humanSelection,computerSelection);
    console.log(result);
    if (result === "computer wins"){
        computerScore++;

    }
    else if (result==="User wins"){
        humanScore++;
        
    }
}
console.log(humanScore,computerScore);

//if the computer wins that means computer score = 1
//computer score is computer score +1
//same for the human score 
