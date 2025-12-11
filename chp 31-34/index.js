var allDays = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
var allMonth = [
  "jan",
  "feb",
  "march",
  "apr",
  "may",
  "june",
  "jul",
  "aug",
  "sep",
  "oct",
  "nov",
  "dec",
];
var currentDate = new Date();
document.write(currentDate.toString()+"<br>");
var currentmonth=(currentDate.getMonth());
var currentMonthName = allMonth[currentmonth];
alert(currentMonthName);
var currentday = currentDate.getDay();
var currentDayName = allDays[currentday - 1];
alert(currentDayName);
if (currentDayName == "sun" || currentDayName == "sat") {
  document.write("It's Fun day");
}else{
  document.write("It's Working day");
}
if (currentDate.getDate() < 16) {
  document.write("<br>" + "First fifteen days of the month");
} else { 
    document.write("Last fifteen days of the month");
  }
  if (currentDate.getTime()<12){
    document.write("<br>"+"It's AM");
  }else{
    document.write("<br>"+"It's PM");
  }
  var laterdate = new Date("December 31, 2025");
  document.write("<br>" + "Later date: " + laterdate);
    
  var ramadanDate = new Date("June 18, 2015");
    var timeDiff = currentDate.getTime() - ramadanDate.getTime();
    var daysDiff = Math.floor(timeDiff / (1000 * 3600 * 24));
   alert(daysDiff + " days have passed since 1st Ramadan, 2015");

   var differencedate = new Date("December 5, 2015");
   var startdate = new Date("January 1, 2015");
    var diff = differencedate.getTime() - startdate.getTime();
    var seconds = Math.floor(diff / 1000);
    document.write("<br>" + "On reference date " + differencedate + ",<br>" + seconds + " seconds had passed since beginning of 2015");

    var currentdate = new Date();
    document.write("<br>" + "Current date: " + currentdate);
    currentdate.setHours(currentdate.getHours() - 1);
    document.write("<br>" + "1 hour ago, it was " + currentdate);
    document.write("<br>" + "Current date: " + currentdate);
    currentdate.setFullYear(currentdate.getFullYear() - 100);
    document.write("<br>" + "100 years back, it was " + currentdate);
    var userAge = prompt("Enter your age:");
    var birthYear = currentDate.getFullYear() - userAge;
    document.write("<br>" + "Your birth year is: " + birthYear);

    var customerName = prompt("Enter your name:");
    var billMonth = prompt("Enter billing month:");
    var unitsConsumed = parseFloat(prompt("Enter number of units consumed:"));
    var chargesPerUnit = 16;
    var netAmount = unitsConsumed * chargesPerUnit;
    var latePaymentSurcharge = 350;
    var grossAmount = netAmount + latePaymentSurcharge;
    document.write("<br><h1>K-Electric Bill</h1>");
    document.write("<br>" + "Customer Name: <b>" + customerName + "</b>");
    document.write("<br>" + "Billing Month: <b>" + billMonth + "</b>");
    document.write("<br>" + "Number of units: <b>" + unitsConsumed.toFixed(2) + "</b>");
    document.write("<br>" + "Charges per unit: <b>" + chargesPerUnit.toFixed(2) + "</b>");
    document.write("<br><br>" + "Net Amount Payable (within Due Date): <b>" + netAmount.toFixed(2) + "</b>");
    document.write("<br>" + "Late Payment Surcharge: <b>" + latePaymentSurcharge.toFixed(2) + "</b>");
    document.write("<br>" + "Gross Amount Payable (after Due Date): <b>" + grossAmount.toFixed(2) + "</b>");    
  