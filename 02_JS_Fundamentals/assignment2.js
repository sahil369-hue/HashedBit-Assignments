console.log("===== JS Assignment 2 =====");

/* 1. Display even numbers from 1 to 100 */
console.log("\n1) Even Numbers from 1 to 100:");
for (let i = 1; i <= 100; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}


/* 2. Calculator using switch */
console.log("\n2) Calculator Function:");

function calculate(num1, num2, operator) {
  switch (operator) {
    case "+":
      return num1 + num2;
    case "-":
      return num1 - num2;
    case "*":
      return num1 * num2;
    case "/":
      if (num2 === 0) {
        return "Cannot divide by zero";
      }
      return num1 / num2;
    default:
      return "Invalid operator";
  }
}

console.log("10 + 5 =", calculate(10, 5, "+"));
console.log("10 - 5 =", calculate(10, 5, "-"));
console.log("10 * 5 =", calculate(10, 5, "*"));
console.log("10 / 5 =", calculate(10, 5, "/"));


/* 3. Tax Calculation using switch */
console.log("\n3) Tax Calculation:");

function findTax(salary) {
  let tax = 0;

  switch (true) {
    case salary > 0 && salary <= 500000:
      tax = 0;
      break;
    case salary > 500000 && salary <= 1000000:
      tax = salary * 0.10;
      break;
    case salary > 1000000 && salary <= 1500000:
      tax = salary * 0.20;
      break;
    case salary > 1500000:
      tax = salary * 0.30;
      break;
    default:
      tax = "Invalid salary";
  }

  return tax;
}

console.log("Tax on 400000 =", findTax(400000));
console.log("Tax on 800000 =", findTax(800000));
console.log("Tax on 1200000 =", findTax(1200000));
console.log("Tax on 2000000 =", findTax(2000000));


/* 4. Sum of product of corresponding digits */
console.log("\n4) Sum of Product of Corresponding Digits:");

function sumProduct(n1, n2) {
  let str1 = n1.toString();
  let str2 = n2.toString();

  // Make both numbers equal length by padding smaller one with zeros at start
  let maxLength = Math.max(str1.length, str2.length);
  str1 = str1.padStart(maxLength, "0");
  str2 = str2.padStart(maxLength, "0");

  let sum = 0;

  for (let i = 0; i < maxLength; i++) {
    sum += Number(str1[i]) * Number(str2[i]);
  }

  return sum;
}

console.log("n1 = 6, n2 = 34 =>", sumProduct(6, 34));
