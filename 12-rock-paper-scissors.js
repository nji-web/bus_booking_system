const score = JSON.parse(localStorage.getItem('score'))||{
          wins:0,
        losses:0,
        ties:0
      };
      updateScoreElement();
      // when you press in the 
      //reset button a null value wuill be generated hier
      /*
if(!score){
    score = {
        wins:0,
        losses:0,
        ties:0
    };
    
}
   */ //this is so that when we press on the null value the scores return to 0
// in the taking the nu;ber from the storage
let isAutoplaying=false;
let intervalId;
function autoPlay(){
if(!isAutoplaying){
    intervalId= setInterval(()=>{
        const playerMove=pickcomputerMove();
        playgame(playerMove);
},1000);
isAutoplaying=true;
}else{
    clearInterval(intervalId);
    isAutoplaying=false;
}
}
document.querySelector('.js-rock-button')
.addEventListener('click',()=>{
    playgame('rock');
});
document.querySelector('.js-move-button')
.addEventListener('click',()=>{
    playgame('paper');
});

document.querySelector('.js-scissors-button')
.addEventListener('click',()=>{
    playgame('scissors');
});

document.querySelector('.reset-button')
.addEventListener('click',()=>{
score.wins=0;
score.losses=0;
score.ties=0;
localStorage.removeItem('score');// this is to remove item from the storage
updateScoreElement();
}
);

document.querySelector('.play-button')
.addEventListener('click',()=>{
    autoPlay();
});

document.addEventListener('keydown',(event)=>{
if(event.key==='r'){
    playgame('rock');
}else if(event.key==='p'){
    playgame('paper');
}else if(event.key=== 's'){
    playgame('scissors');
}
});


        function playgame(playerMove){
 const computerMove =  pickcomputerMove();
    let result='';
        if(playerMove === 'scissors'){
    if(computerMove === 'rock'){
        result= 'you lose';
        }
        else if(computerMove === 'paper '){
        result='you win';

        }
        else if(computerMove === 'scissors'){
        result='tie';
        }
        }
        
        else if(playerMove=== 'paper'){
          if(computerMove === 'rock'){
        result= 'you win';
        }
        else if(computerMove === 'paper '){
        result= 'tie';

        }
        else if(computerMove === 'scissors'){
        result='you lose';
        }

        }
        
        else if(playerMove==='rock'){
        if(computerMove === 'rock'){
        result= 'tie';
        }
        else if(computerMove === 'paper '){
        result= 'you lose';

        }
        else if(computerMove === 'scissors'){
        result='you win';
        }
        }

        if(result === 'you win'){
          score.wins += 1;
        }else if(result === 'you lose')
{
    score.losses += 1;
}    
else if(result === 'tie'){
score.ties +=1;

}

localStorage.setItem('score',JSON.stringify(score));
updateScoreElement();

document.querySelector('.js-move').innerHTML=`You
    <img src="images/${playerMove}-emoji.png" class="move-icon">
    <img src="images/${computerMove}-emoji.png" class="move-icon">
    Computer`;
document.querySelector('.js-result').innerHTML=`${result}`;
        }
function updateScoreElement(){
document.querySelector('.js-score').innerHTML=`wins: ${score.wins}, losses: ${score.losses},ties : ${score.ties}`;

}
        let computerMove='';
   function pickcomputerMove(){
    const random= Math.random();
if(random>=0 && random<1/3){
    computerMove='rock';
}
else if(random>=1/3 && random<2/3){
    computerMove='paper';
}else if(random>=2/3 && random<1){
computerMove='scissors';
}
return 'rock';
   }