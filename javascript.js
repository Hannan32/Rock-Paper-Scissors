

//getting the computer to make random choice

function getComputerChoice (){
    let choice = Math.random();
    console.log(choice)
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

console.log(getComputerChoice())

//getting the user input

//constructing user interface prompt message



function getHumanChoice(){
    let userChoice = window.prompt()
    console.log(userChoice)
    if (userChoice === null){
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
console.log(getHumanChoice())

