var date = new Date();
document.write(date);
var fname= prompt("Enter Your First Name");
var lname= prompt("Enter Your Last Name");
var fullname=(fname+lname)
function greetings(){
alert("Welcome " + fullname);
}
greetings()


function additon(){
    var num1=Number(prompt("Enter First num"))
    var num2=Number(prompt("Enter Second num")) 
    alert(num1+num2)
}
additon()
function calc(){
    var num1=Number(prompt("Enter First num"))
    var num2=Number(prompt("Enter Second num"))
    var ope=prompt("Enter Operator"); 
    var ans=eval(num1+ ope + num2)
    alert(ans)

}
calc()
var num =Number(prompt("Enter a number to find its square"))
function square(num){
    alert(num*num);
}
square(num);

var n=Number(prompt("Enter a number to find its factorial"))
function factorial(n){
    for(var i=n-1;i>=1;i--){
        var fn =n=n*i;
        alert(fn);
    }
}
factorial(n);

var start=Number(prompt("Enter Starting Number"))
var end=Number(prompt("Enter Ending Number"))
function counting(start,end){
    for(var i=start;i<=end;i++){
        document.write(i + "<br>")
    }
}
counting(start,end);

var base=Number(prompt("Enter Base"))
var perp=Number(prompt("Enter Perpendicular"))
function hypotenuse(base,perp){
    h= base*base + perp*perp;
    final= Math.sqrt(h);
    alert("Hypotenuse is " + final);
}
hypotenuse(base,perp);

var width=Number(prompt("Enter Width"))
var height=Number(prompt("Enter Height"))
function area(width,height){
    a= width*height;
    alert("Area is " + a);
}
area(width,height);

function uppercase(){
    var str=prompt("Enter a string");
    var first= str.charAt(0);
    var upper= first.toUpperCase();
    var rest= str.slice(1);
    var final= upper + rest;
    alert("String after conversion: " + final);
}

uppercase();

function longestword(){
    var str=prompt("Enter a string");
    var words= str.split(" ");
    var longest= "";
    for(var i=0;i<words.length;i++){
        if(words[i].length>longest.length){ 
            longest= words[i];
        }
    }
    alert("Longest word is: " + longest);
}
longestword();

function wordcount(){
    var str=prompt("Enter a string");
    var char=prompt("Enter a character to count its occurrences");
    var count=0;
    for(var i=0;i<str.length;i++){
        if(str.charAt(i)===char){
            count++;
        }
    }
    alert("The character " + char + " occurs " + count + " times.");
}
wordcount();

function calcCircumfrence(){
    var radius=Number(prompt("Enter radius of circle"));
    var circumfrence= 2 * 3.14 * radius;
    alert("Circumfrence is: " + circumfrence);
}
calcCircumfrence();

function calcArea(){
    var radius=Number(prompt("Enter radius of circle"));
    var area= 3.14 * radius * radius;
    alert("Area is: " + area);
}
calcArea();