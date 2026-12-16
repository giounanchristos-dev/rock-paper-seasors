function playGame(){
  
function playRound(){function getComputerChoice(){
const randomNumber=Math.floor(Math.random()*3);
if(randomNumber===0){
return "Rock"
}else if(randomNumber===1){
    return "Paper"
}else {
    
    return "Scissors"
}
}
  
function getHumanChoice(){
    const humanChoice=prompt(`Choose Rock Paper or Scissors`);
    let humanChoice1 =humanChoice.slice(0,1).toUpperCase();
    let humanChoice2 =humanChoice.slice(1).toLowerCase();
    let humanChoice3 =humanChoice1+humanChoice2
    return  humanChoice3
}

const computerSelection= getComputerChoice();
const humanSelection=getHumanChoice();

if(computerSelection==="Rock" && humanSelection==="Scissors" || computerSelection==="Scissors" && humanSelection==="Paper" || computerSelection==="Paper" && humanSelection==="Rock"){
    computerCount+=1;
}else if(humanSelection==="Rock" && computerSelection==="Scissors" || humanSelection==="Scissors" && computerSelection==="Paper" || humanSelection==="Paper" && computerSelection==="Rock"){
    humanCount+=1;
}else {console.log(`Its a tie`);
}

console.log(`Human:${humanSelection}`);
console.log(`Computer: ${computerSelection}`);
console.log(`The score is: Computer:${computerCount} vs Human:${humanCount}`)
let gameScore=(computerCount+humanCount)

if(computerSelection===humanSelection || computerSelection!==humanSelection){
    if(computerSelection===0 && humanSelection===0){
        roundCount=gameScore+1
    }
    roundCount++
}
console.log(`Round: ${roundCount}`);
if(computerCount<=2 && humanCount<=2){
    return playRound() 
}else if(computerCount===3){
    console.log("you lose!")
}else if(humanCount===3) console.log("Congratulations you win")

}
let computerCount=0;
let humanCount=0;
let roundCount=0;
/* return playRound(); */
playRound()
}

playGame();




    



        
    
                
            

