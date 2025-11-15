var timer=20;
 var score=0;
var hitrn=0;
//event bubbleing jisme click karoge woh paticular key par event run hoga aur event listener na milne par event parent par listener dhunega 



function increasescore(){
  score += 10;
  document.querySelector("#scoreval").textContent=score;
}

function getNewHit(){
  hitrn =Math.floor(Math.random()*10);
  document.querySelector("#hitvalue").textContent=hitrn;
}
 
 
 function makeBubble(){
 var clutter="";

 for(var i=1;i<=112;i++){
    var vp=Math.floor(Math.random()*10);
   clutter += `<div class="bubble">${vp}</div>`;
 }
 document.querySelector("#pbttm").innerHTML=clutter;
}
 //math.floor converts point number in to single number and math.random will give number between 1 to 10

 
 function runTimer(){
var timerint=setInterval(function(){
  if (timer >0){
timer--;
document.querySelector("#timerval").textContent = timer;
  }
  else{
    clearInterval(timerint);
    document.querySelector("#pbttm").innerHTML = `<h1>GAME OVER </h1> `;
  }
},1000);
 }

 document.querySelector("#pbttm").addEventListener("click",
  function(dets){
    var clickednum = Number(dets.target.textContent);
 if (clickednum === hitrn){
   increasescore(); 
   makeBubble();
 getNewHit();
 }
  })
 
 
  makeBubble();
  runTimer();
  getNewHit();
 