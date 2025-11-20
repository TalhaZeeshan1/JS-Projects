     
var firstName = prompt("Enter your first name:");
var lastName = prompt("Enter your last name:");

var fullName = firstName + " " + lastName;


var phone = prompt("Enter your favorite mobile phone model:");

document.write("My favorite phone is: " + phone + "<br>");
document.write("Length of string: " + phone.length);

var word = "Pakistani";
var index = word.indexOf("n");

document.write("String: " + word + "<br>");
document.write("Index of 'n': " + index);


var text = "Hello World";
var lastIndex = text.lastIndexOf("l");

document.write("String: " + text + "<br>");
document.write("Last index of 'l': " + lastIndex);

var word = "Pakistani";
var character = word.charAt(3);

document.write("String: " + word + "<br>");
document.write("Character at index 3: " + character);



var city = "Karachi";
var newCity = city.replace("kara", "Islam");

document.write("City: " + city + "<br>");
document.write("After replacement: " + newCity);

 var message = "Talha and Rayyan are best friends. They play cricket and football together.";
var newMessage = message.replace(/and/g, "&");

document.write("Original message: " + message + "<br>");
document.write("After replacement: " + newMessage);

var str = "422";

document.write("Value: " + str + "<br>");
document.write("Type: " + typeof str + "<br>");

var num = Number(str);

document.write("Value: " + num + "<br>");
document.write("Type: " + typeof num);


var userInput = prompt("Enter something:");
var upperCase = userInput.toUpperCase();

document.write("User input: " + userInput + "<br>");
document.write("Upper case: " + upperCase);




var userInput = prompt("Enter something:");
var titleCase = userInput.charAt(0).toUpperCase() + userInput.slice(1).toLowerCase();

document.write("User input: " + userInput + "<br>");
document.write("Title case: " + titleCase);


var num = 35.36;
var str = num.toString();
var result = str.replace(".", "");

document.write("Number: " + num + "<br>");
document.write("Result: " + result);


var username = prompt("Enter a username:");

var invalid = false;

for (var i = 0; i < username.length; i++) {
    var code = username.charCodeAt(i);

    if (code === 33 || code === 44 || code === 46 || code === 64) {
        invalid = true;
        break;
    }
}

if (invalid) {
    alert("Please enter a valid username");
} else {
    alert("Username accepted: " + username);
}


var items = ["cake", "apple pie", "biscuits", "chips", "patties"];

var userInput = prompt("Welcome to ABC Bakery. What do you want to order?");

var searchItem = userInput.toLowerCase();
var index = items.indexOf(searchItem);

if (index !== -1) {
    document.write(searchItem + " is <strong>available</strong> at index " + index + " in our bakery");
} else {
    document.write("We are sorry. " + searchItem + " is <strong>not available</strong> in our bakery");
}






