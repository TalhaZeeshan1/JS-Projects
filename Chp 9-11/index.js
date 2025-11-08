var city=prompt("Enter city name:");
if(city==="Karachi" || city==="karachi"){
    alert("Welcome to city of lights");
}

var gender=prompt("Enter your gender:");    
if(gender==="male" || gender==="Male"){
    alert("Good Morning Sir.");
}else{
    alert("Good Morning Ma'am.");
}
var signal=prompt("Enter traffic signal color:");
if(signal==="red" || signal==="Red"){
    alert("Must Stop");
}else if(signal==="yellow" || signal==="Yellow"){
    alert("Ready to move");
}else if(signal==="green" || signal==="Green"){
    alert("Move now");
}
var fuel=prompt("Enter remaining fuel in car (in litres):");
if(fuel<0.25){
    alert("Please refill the fuel in your car");
}
var a = 4;
if (++a === 5){
alert("given condition for variable a is true");
}
var b = 82;
if (b++ === 83){
alert("given condition for variable b is true");
}
var c = 12;
if (c++ === 13){
alert("condition 1 is true");
}
if (c === 13){
alert("condition 2 is true");
}           
if (++c < 14){
alert("condition 3 is true");
}
if(c === 14){
alert("condition 4 is true");
}
var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;
if (totalCost === laborCost + materialCost){
alert("The cost equals");
}
if (true){
    alert("True");
}
if (false){
    alert("False");
}
if("car" < "cat"){
    alert("car is smaller than cat");
}
var marksObtained=+prompt("Enter marks obtained in three subjects:");
var totalMarks=300;
var percentage=(marksObtained/totalMarks)*100;
var grade,remarks;
if(percentage>=80){
    grade="A-one";
    remarks="Excellent";
}
else if(percentage>=70){
    grade="A";
    remarks="Good";
}       
else if(percentage>=60){
    grade="B";
    remarks="You need to improve";
}
else{
    grade="Fail";
    remarks="Sorry";
}
document.write("Marks Sheet");
document.write("Total Marks: "+totalMarks+"<br>");
document.write("Marks Obtained: "+marksObtained+"<br>");        
document.write("Percentage: "+percentage+"%<br>");
document.write("Grade: "+grade+"<br>");
document.write("Remarks: "+remarks+"<br>");
var secretNumber=7;
var userGuess=+prompt("Guess the secret number (between 1 and 10):");
if(userGuess===secretNumber){
    alert("Bingo! Correct answer");
}   
else if(userGuess===secretNumber+1){
    alert("Close enough to the correct answer");
}
var number=+prompt("Enter a number to check if it is divisible by 3:");
if(number%3===0){
    alert(number+" is divisible by 3");
}else{
    alert(number+" is not divisible by 3");
}
var number=+prompt("Enter a number to check if it is even or odd:");
if(number%2===0){
    alert(number+" is even");
}else{
    alert(number+" is odd");
}
var temperature=+prompt("Enter the temperature:");
if(temperature>40){
    alert("It is too hot outside.");
}else if(temperature>30){
    alert("The Weather today is Normal.");
}   
else if(temperature>20){
    alert("Today’s Weather is cool.");
}
else if(temperature>10){
    alert("OMG! Today’s weather is so Cool.");
}   
var firstNumber=+prompt("Enter first number:");
var secondNumber=+prompt("Enter second number:");
var operation=prompt("Enter operation (+, -, *, /, %):");
var result;
if(operation==="+"){
    result=firstNumber+secondNumber;
}
else if(operation==="-"){
    result=firstNumber-secondNumber;
}
else if(operation==="*"){
    result=firstNumber*secondNumber;
}
else if(operation==="/"){
    result=firstNumber/secondNumber;
}