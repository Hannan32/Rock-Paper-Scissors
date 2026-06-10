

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

