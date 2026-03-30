let gameSeq=[];
let userSeq=[];
let colors=['red','green','yellow','purple'];
let started=false;
let level=0;
let h3=document.querySelector('h3');
document.addEventListener('keypress',function(){
    if(started==false){
        console.log('game is started');
        started=true;
        levelUp();
    }
    
    
});

const gameflashUp=function(btn){
    // to flash the previous colors in  the game
    btn.classList.add('gameflash');
    setTimeout(()=>{
        btn.classList.remove('gameflash');
    },140);
}
const userflashUp=function(btn){
    //to flash the color that the user has choosen
    btn.classList.add('userflash');
    setTimeout(()=>{
        btn.classList.remove('userflash');
    },140);
}


const levelUp=function (){
     //when ever levelUp is called the userSequence should be empty and it should start from the beginning because levelUp() should only be called when the user clicks the colors in level no.of times 
    userSeq=[];
     level++;
     h3.innerText=`Level ${level}`;

     //random button is choose:
     let randCol=colors[Math.floor(Math.random()*4)];
     console.log(randCol);
     gameSeq.push(randCol);
     console.log(gameSeq);
     
         let randbtn=document.querySelector(`.${randCol}`);
         
         gameflashUp(randbtn);
        

}

const checkAns=function(idx){
    console.log("current level:",level);
    
    if(userSeq[idx]==gameSeq[idx]){
        if(userSeq.length==gameSeq.length){
            setTimeout(levelUp,1000);
        }
    }
    else{ 
        h3.innerHTML=`Game Over! Your score is ${level}.<br> Press any key Start</br>`;
       let body=document.querySelector('body');
       body.style.backgroundColor='red';
       setTimeout(()=>{
        body.style.backgroundColor='white';
       },150);
         //reset the game
         reSet();
    }
}

const buttonpress=function(){
    let button=this;
    //we should also add the color in the user sequence
    userSeq.push(button.getAttribute('id'));
    
    // now that div button should be flashed up
    userflashUp(button);
    //after flashing we should also check whether that user sequence is matching with the game sequence or not 
    checkAns(userSeq.length-1);
   
    
}

let allbtns=document.querySelectorAll('.btn');
for(btn of allbtns){
    btn.addEventListener('click',buttonpress);
}

const reSet=function(){
     level=0;
     userSeq=[];
     gameSeq=[];
     started=false;
}

