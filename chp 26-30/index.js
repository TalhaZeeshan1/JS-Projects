var num=prompt("Enter a decimal number:");
document.write("Number: "+num+"<br>");
document.write("Round off value: "+Math.round(num)+"<br>");
document.write("Floor value: "+Math.floor(num)+"<br>");
document.write("Ceil value: "+Math.ceil(num));

var num2=prompt("Enter a negative decimal number:");
document.write("<br><br>Number: "+num2+"<br>");
document.write("Round off value: "+Math.round(num2)+"<br>");
document.write("Floor value: "+Math.floor(num2)+"<br>");
document.write("Ceil value: "+Math.ceil(num2));

var absNum=prompt("Enter a number to find its absolute value:");
document.write("<br><br>The absolute value of "+absNum+" is "+Math.abs(absNum));

var dice=Math.floor(Math.random()*6)+1;
document.write("<br><br>Random dice value: "+dice);

var coin=Math.floor(Math.random()*2)+1;
if(coin===2){
    document.write("<br><br>Random coin value: Heads");
}
else{
    document.write("<br><br>Random coin value: Tails");
}
var randNum=Math.floor(Math.random()*100)+1;
document.write("<br><br>Random number between 1 and 100: "+randNum);    

var userWeight=prompt("Enter your weight in kilograms:");
var weight=parseFloat(userWeight);
document.write("<br><br>Your weight is: "+weight+" kilograms");

var secretNum=Math.floor(Math.random()*10)+1;
var userGuess=prompt("Guess the secret number between 1 and 10:");
if(parseInt(userGuess)===secretNum){
    alert("Congratulations! You guessed the secret number.");
}