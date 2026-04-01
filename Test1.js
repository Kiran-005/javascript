/*let num=prompt("Enter a number");
let count=0;
let temp=Number(num);
let fact=1;
while(temp>0){
    count++;
    temp=Math.floor(temp/10);
}
console.log(`Number of digits: ${count}`);

while(temp>0){
    count=temp%10;
    sum=sum+count;
    temp=Math.floor(temp/10);
}console.log(`Last digit: ${count}`);
console.log(`Sum of digits: ${sum}`);
for (let i=1;i<=num;i++){

fact=fact*i;

}console.log(`Product of digits: ${fact}`) 
let num=prompt("Enter a number");
let sum=Math.random();
console.log(`Random number: ${sum}`);
let k=sum*num;
k=Math.floor(k);
//console.log(`Random number: ${k+1}`);
let guess=prompt("Guess the number");
while(num>0){
    if(guess==quit){
        console.log("You quit the game");
        break;
    }
    if(guess>k+1){
        console.log("Too high! Try again.");
    }
    else if(guess<k+1){
        console.log("Too low! Try again.");
    }
    else if(guess==k+1){
        console.log("Congratulations! You guessed the number.");
        guess=quit;
        
        break;}
        
    guess=prompt("Guess the number");}
function calculate(num1,num2,num3){
    return (num1+num2+num3)/3;
}
console.log(calculate(10,20,30));
function mul(j){
    for(let i=1;i<=10;i++){
        console.log(`${j} x ${i} = ${j*i}`);
}
if(j==0){
    console.log("Multiplication table for 0 is not defined.");
}
}
let num=prompt("Enter a number to print its multiplication table");
mul(num);
mul(5);
function multiple(func,n)
{
    for(let i=1;i<=n;i++){
        func();
}}

let greet=function(){
    console.log(`Hello, Kiran!`);
}
greet();
multiple(function(){greet()},3);
let t=0;
let student={
    name:"Kiran",
    age:20,
    grade:"A",
    maths:95,
    science:90,
    english:85,
    gettotal(){
        t=this.maths+this.science+this.english;
        console.log(`Total marks: ${t}`);
    }


}
student.gettotal();
const wish=(name)=>{
    console.log(`Hello, ${name}!`);

}
console.log(`Welcome to the program! my name is ${wish("Kiran")}`);
setTimeout(()=>{console.log("Time's up!");}, 5000);
let num=prompt("Enter a number");
let a=(num)=>{
    if(num%2==0){
        console.log(`${num} is even`);
    }
}
a(num);
let obje={
    message: "Hello, World!",
    subobje() {
        console.log(this.message);
    }

}; setTimeout(obje.subobje, 4000);
let arr=[1,2,3,4,5];

let k=function(el)
{    console.log(el)};
arr.forEach(k);
let arr=[1,2,3,4,5];
let double=arr.map((el)=> el*el);
console.log(double);
function print (el)
{    console.log(el);
}
arr.forEach(print);
let arr=[1,2,3,88,5];
//let even=arr.filter((el)=> el%2==0);
//console.log(even);
//let sum=arr.reduce((acc,el)=> (acc+el));
//console.log(sum);
let max=arr.reduce((acc,el)=> {
    if(el<acc){
        return el;

    }
    else{
        return acc;}
});
console.log(max);
const pi=3.14;
let radius;
let result;
 document.getElementById("submit").onclick=function(){
    
    radius=document.getElementById("myArea").value;
    radius=Number(radius);
    result=2*pi*radius;
    document.getElementById("myh3").textContent=result;



    
}*/