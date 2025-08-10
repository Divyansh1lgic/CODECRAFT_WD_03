let computerMove;
        
let result = '';

const score ={
Wins : 0,
Losses :0,
Ties :0
} ; 

updateScoreElement();




function pickComputerMove(){

    const RandomNumber = Math.random();

    if(RandomNumber >= 0 && RandomNumber <= 1/3){
        computerMove = 'Rock';
    }
    else if(RandomNumber >= 1/3 && RandomNumber <=2/3){
        computerMove = 'Paper';
    }
    else if(RandomNumber >=2/3 && RandomNumber <= 1){
        computerMove = 'Scissors';
    }

}

let isAutoPlaying = false;
let intervalId;

function autoplay(){
    if(!isAutoPlaying){

   intervalId = setInterval(function() {

        const playerMove = pickComputerMove();

    compareMove(playerMove);
    }, 1000);
    isAutoPlaying = true;
}

else {
    clearInterval(intervalId); 
    isAutoPlaying= false;
}

}

function compareMove(playerMove)
{
     
    if(playerMove === 'Rock'){

        if(computerMove === 'Rock'){
            result = 'You tie';
        }
        else if(computerMove === 'Paper'){
            result = 'You lose';
        }
        else if(computerMove === 'Scissors'){
            result = 'You win';
        }
    }

    else if(playerMove === 'Paper'){
        
        if(computerMove === 'Rock'){
            result = 'You win';
        }
        else if(computerMove === 'Paper'){
            result = 'You tie';
        }
        else if(computerMove === 'Scissors'){
            result = 'You lose';
        }
    }

    else if(playerMove === 'Scissors'){
        
        if(computerMove === 'Rock'){
            result = 'You lose';
        }
        else if(computerMove === 'Paper'){
            result = 'You win';
        }
        else if(computerMove === 'Scissors'){
            result = 'You tie';
        }
    }

    {
    if(result === 'You win'){
        score.Wins += 1;
    }
    else if(result === 'You lose'){
        score.Losses += 1;
    }
    else if(result === 'You tie'){
        score.Ties += 1;
    }
}

updateScoreElement();

document.querySelector('.js-result')
.innerHTML = result;
document.querySelector('.js-show')
.innerHTML =   `  You
<img src="images/${playerMove}-emoji.png" class="move-icon">

<img src="images/${computerMove}-emoji.png"  class="move-icon">
Computer`
;


}

function updateScoreElement(){

document.querySelector('.js-score').innerHTML = `Wins : ${score.Wins} , Losses :${score.Losses} , Ties : ${score.Ties}`

}





