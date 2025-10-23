// // Palindrome Number Check using prompt()

// let number = prompt("Enter a number:"); // take input from user

// function isPalindrome(num) {
//     // Convert number to string
//     let str = num.toString();

//     // Reverse the string
//     let reversedStr = str.split('').reverse().join('');

//     // Compare original and reversed
//     return str === reversedStr;
// }

// if (isPalindrome(number)) {
//     alert(number + " is a Palindrome number.");
// } else {
//     alert(number + " is NOT a Palindrome number.");
// }

 let num = parseInt(prompt("Enter a number:"));  // user input
    let originalNum = num; 
    let reversed = 0;

    // reverse the number using loop
    while (num > 0) {
      let digit = num % 10;          
      reversed = reversed * 10 + digit;
      num = Math.floor(num / 10);    
    }

    // check palindrome
    if (originalNum === reversed) {
      alert(originalNum + " is a Palindrome number.");
    } else {
      alert(originalNum + " is NOT a Palindrome number.");
    }