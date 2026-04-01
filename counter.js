let decrement=document.getElementById("decrement");
let reset=document.getElementById("reset");
let increment=document.getElementById("increment");
let h1=document.getElementById("h1");
let count=0;
 increment.onclick=function(){
        count++;
        h1.innerHTML=count;}
decrement.onclick=function(){
    count--;
    h1.textContent=count;}
reset.onclick=function (){
    count=0;
    h1.textContent=count;
}

