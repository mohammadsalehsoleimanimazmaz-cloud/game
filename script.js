let random=Math.floor(Math.random()*10+1);
let attempts=0;
let guess=document.getElementById("guess");
let btn=document.getElementById("btn");
let result=document.getElementById("result");
let attemptsText=document.getElementById("attempts")
let restart=document.getElementById("restart");
let progress=document.getElementById("progress");
let score=0;
let scoreText=document.getElementById("score");
btn.onclick=function(){
    let userNumber=Number(guess.value);
    attempts++;
    progress.style.width=(5-attempts)*20+"%";
    if(arguments<=2){
        progress.style.backgroundColor="blue";
    }
    else if(attempts<=4){
        progress.style.backgroundColor="orange";
    }
    else{
        progress.style.backgroundColor="red";
    }
    attemptsText.innerHTML="تعداد تلاش ها: "+attempts;
    if(userNumber==random){
        result.innerHTML="🌹آفرین! درست حدس زدی"
        btn.disabled=true;
        guess.disabled=true;
        score++;
        scoreText.innerHTML="امتیاز: "+score;
    }
    else if(userNumber<random){
        result.innerHTML="! یک عدد بزرگتر حدس بزن" ;
    }
    else{
        result.innerHTML="یک عدد کوچکتر حدس بزن";
    }
    if(userNumber !=random && attempts==5){
        result.innerHTML="فرصت ها تموم شد! عدد درست "+random+".بود"
        btn.disabled=true;
        guess.disabled=true;
    }
}
restart.onclick=function(){
    random=Math.floor(Math.random()*10)+1;
    attempts=0;
    progress.style.width="100%";
    progress.style.backgroundColor="#5656d8";
    guess.value="";
    result.innerHTML="";
    attemptsText.innerHTML="";
    btn.disabled=false;
    guess.disabled=false;
}