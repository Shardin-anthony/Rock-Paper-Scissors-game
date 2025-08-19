var getUserChoice = function (userInput) {
    userInput = userInput.toLowerCase()
    if (userInput == "rock" || userInput == "paper" || userInput == "scissors")
        return (userInput)
    else 
    console.log("Error, invalid input.")
}

// console.log(getUserChoice("rock")); 

let getComputerChoice = function () {
var num1 = (Math.floor(Math.random() * 3))
if (num1 === 0)
    return ("rock")
else if (num1 === 1)
    return ("paper")
else if (num1 === 2)
    return ("scissors")
else 
    console.log("Error.")
}

// console.log(getComputerChoice());

let determineWinner = function (userChoice, computerChoice) {
    if (userChoice === computerChoice)
        return ("The game was a tie")

    if (userChoice === "rock")
        if (computerChoice === "paper")
            return ("Computer smothers rock")
        else 
            return ("The human wins")

    if (userChoice === "paper")
        if (computerChoice === "scissors")
            return ("Computer wins")
        else 
            return ("human smothers rock")
    
    if (userChoice === "scissors")
        if (computerChoice === "rock")
            return ("computer wins")
        else
            return ("human wins")
    
}
   
var playGame = function() {
    var userChoice = getUserChoice("SCissors")
    var computerChoice = getComputerChoice()
    console.log(userChoice)
    console.log(computerChoice)
    console.log(determineWinner(userChoice, computerChoice))

    
}

playGame()
