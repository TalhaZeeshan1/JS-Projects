function leapYear(year) {
    var year = prompt("Enter a year to check if it's a leap year:");
    if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
        alert(year + " is a leap year.");
    }else {
        alert(year + " is not a leap year.");
    }
}
leapYear();

function areaOfTriangle() {
    a= prompt("Enter the length of side a:");
    b= prompt("Enter the length of side b:");
    c= prompt("Enter the length of side c:");
    var s = (parseFloat(a) + parseFloat(b) + parseFloat(c)) / 2;
    area = s * (s - a) * (s - b) * (s - c);
    alert("The area of the triangle is: " + Math.sqrt(area));
}
areaOfTriangle();

var Sub1= prompt("Enter the first subject marks:");
var Sub2= prompt("Enter the second subject marks:");
var Sub3= prompt("Enter the third subject marks:");
function averageMarks() {
    var average = (parseFloat(Sub1) + parseFloat(Sub2) + parseFloat(Sub3)) / 3;
    return average;
}
function percentageMarks() {
 var percentage = ((parseFloat(Sub1) + parseFloat(Sub2) + parseFloat(Sub3)) / 300) * 100;
 return percentage;
}
function mainFunction() {   
    var avg = averageMarks();
    var perc = percentageMarks();
    alert("The average marks are: " + avg + "\nThe percentage is: " + perc + "%");
}
mainFunction();


var cities = [
"Atlanta",
"Baltimore",
"Chicago",
"Denver",
"Los Angeles",
"Seattle"];

function indexof(){
     
    city = prompt("Enter city name:");
    for (let index = 0; index < cities.length; index++) {
        const element = cities[index];
        if (element === city) {
            var pos = (index);
            console.log(pos);
            break;
        }else{
            pos = "";
        }
        
        
    }
    if (pos === "") {
        alert(-1);
    } else {
        alert(pos);
    }
}
indexof();