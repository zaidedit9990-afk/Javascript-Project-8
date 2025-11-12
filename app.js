// Chapter # 26-30






// Question#1




var userNum = +prompt("Enter a positive integer:")



document.writeln("<h1>Answer#1</h1>Number: " + userNum + "<br>");
document.writeln("Round off value: " + Math.round(userNum) + "<br>");
document.writeln("Floor value: " + Math.floor(userNum) + "<br>");
document.writeln("Ceil value: " + Math.ceil(userNum) + "<br>");






// question#2







var negNum = +prompt("Enter a negative number:");


document.writeln("<h1>Answer#2</h1>Number: " + negNum + "<br>");
document.writeln("Round off value: " + Math.round(negNum) + "<br>");
document.writeln("Floor value: " + Math.floor(negNum) + "<br>");
document.writeln("Ceil value: " + Math.ceil(negNum) + "<br>");








// Question#3








var userInputNum = +prompt("Enter a number:");


var absoluteValue = Math.abs(userInputNum);


document.writeln("<h1>Answer#3</h1> The absolute value of " + userInputNum + " is " + absoluteValue);









// Question#4










var randomNum = Math.floor(Math.random() * 6) + 1;

// Display the value
document.writeln("<h1>Answer#4</h1> Random dice value: " + randomNum);







// Question#5








var userToss = Math.floor(Math.random() * 2);


if (userToss === 0) {
    document.writeln("<h1>Answer#5</h1> Random coin value: Tails");
} else {
    document.writeln("Random coin value: Heads");
}







// Question#6







var randomNumber = Math.floor(Math.random() * 100) + 1;



document.writeln(" <h1>Answer#6</h1> Random number between 1 and 100 |: " + randomNumber);








// Question#7








var weightInput = prompt("Enter your weight (e.g. 50, 50kgs, 50.2kgs, 50.2kilograms):");


var weight = parseFloat(weightInput);


document.writeln("<h1>Answer#7</h1>The weight of user is " + weight + " kilograms");








// Question#8











var secretNumber = Math.floor(Math.random() * 10) + 1;


var userGuess = +prompt("Guess the secret number (between 1 and 10):");


if (userGuess === secretNumber) {
    document.writeln("<h1>Answer#8</h1>🎉 Congratulations! You guessed the secret number correctly!");
} else {
    document.writeln("<h1>Answer#8</h1>😅 Sorry! The secret number was " + secretNumber);
}
