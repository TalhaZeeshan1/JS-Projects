var ch = prompt("Enter a letter:"); // user enters one character
var code = ch.charCodeAt(0); // get ASCII code

if (code >= 65 && code <= 90) {
  alert(ch + " is an uppercase letter");
} 
else if (code >= 97 && code <= 122) {
  alert(ch + " is a lowercase letter");
} 
else {
  alert(ch + " is not a letter");
}

var num1 = Number(prompt("Enter first number:"));
var num2 = Number(prompt("Enter second number:"));

if (num1 > num2) {  
    alert(num1 + " is larger than " + num2);
}
else if (num2 > num1) {  
    alert(num2 + " is larger than " + num1);
}
else {  
    alert("Both numbers are equal");
}

var pass="124529";
var userPass = prompt("Enter your password:");
if (userPass === "") {
    alert("Please enter your password");
}
else if (userPass === pass) {
    alert("Correct! The password you entered matches the original password");
}
else {
    alert("Incorrect password");
}
 var time = Number(prompt("Enter time in 24-hour format (e.g., 1900 for 7 PM):"));

if (time >= 0 && time < 1200) {  
    alert("Good morning!");
}
else if (time >= 1200 && time < 1700) {  
    alert("Good afternoon!");
}
else if (time >= 1700 && time < 2100) {
    alert("Good evening!");
}
else if (time >= 2100 && time <= 2359) {  
    alert("Good night!");
}



