
const paraEl1=document.getElementById("para1");
const paraEl2=document.getElementById("para2");
const paraEl3=document.getElementById("para3");
const userCount=document.getElementById("count1");
const computerCount=document.getElementById("count2");
const gameCount=document.getElementById("count3");

let ucount=0;
let ccount=0;
let gCount =1;

function playGame(userChoice){
    
    const options=["scissor","paper","rock"];
    
const randomNum=Math.floor((Math.random()*3));
const computerChoice=options[randomNum];
console.log("userChoice" , userChoice);
console.log("computerChoice" ,computerChoice);


paraEl1.innerText= "computerChoice: " +computerChoice;
paraEl2.innerText="userChoice:  "+userChoice;

if(userChoice===computerChoice){
    
    paraEl3.innerText="Result:tie😊";
    paraEl3.style.color="black"
}
else if((userChoice==="rock"&&computerChoice==="scissor") ||
(userChoice==="paper"&&computerChoice==="rock") ||
(userChoice==="scissor"&&computerChoice==="paper")){
    console.log("you win");
      paraEl3.innerText="Result:you win😀";
      paraEl3.style.color="green"
      ucount=ucount+1;
      userCount.innerText="User Count: "+ucount
    
      
}else{


   paraEl3.innerText="Result:you lost🥲";
   paraEl3.style.color="red"; 
   ccount=ccount+1
   computerCount.innerText="Computer Count: "+ccount;

}

gameCount.innerText = "Game Count: "+ gCount++;
  

}

function reset(){
      ucount=0;
        ccount=0;
        gCount =0;
gameCount.innerText="Game Count : "+gCount;
 userCount.innerText="User Count : "+ucount;
computerCount.innerText="Computer Count : "+ccount;

}

