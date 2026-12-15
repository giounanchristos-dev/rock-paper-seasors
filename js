function getComputerChoice(){
const randomNumber=Math.floor(Math.random()*3);
if(randomNumber===0){
console.log ("Rock")
}else if(randomNumber===1){
    console.log ("Paper")
}else {
    
    return "Scissors"
}
}
console.log(getComputerChoice());

function getHumanChoice(){
    const humanChoice=promt(`Επελεξε`)
    console.log(humanChoice);
}

        
    
                
            

