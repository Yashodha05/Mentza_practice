Problem 3

Practice mode
easy
Armstrong Numbers
An Armstrong number is a number that is the sum of its own digits each raised to the power of the number of digits.

For example:

9 is an Armstrong number, because 9 = 9^1 = 9
10 is not an Armstrong number, because 10 != 1^2 + 0^2 = 1
153 is an Armstrong number, because: 153 = 1^3 + 5^3 + 3^3 = 1 + 125 + 27 = 153
154 is not an Armstrong number, because: 154 != 1^3 + 5^3 + 4^3 = 1 + 125 + 64 = 190
Write some code to determine whether a number is an Armstrong number.

Your task
Complete the function in the code editor so that it returns the answer. The tests call your function and check the value that it returns.

You can print values to check your work. Printed text shows with your results, but the tests do not check it.


function isArmstrongNumber(number) {
  if(number >= 0 && number <= 9){
    return true;
  }
  let digits=number.toString().split("");
  let power=digits.length;
  let sum=0;
  for (let i of digits){
    sum= sum + Math.pow(Number(i), power);
  }
  return sum===number;
}
