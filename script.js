// Задание 1
function sayHello() {
  console.log("Hello World");
}

sayHello();


//  Задание 2
function sum(a, b) {
  return a + b;
}

console.log(sum(5, 3));
console.log(sum(10, 2));


//  Задание 3
function isEven(num) {
  if (num % 2 === 0) {
    console.log("even");
  } else {
    console.log("odd");
  }
}

isEven(4);
isEven(7);


//  Задание 4
function calcTax(budget, taxPercent) {
  let afterTax = budget - (budget * taxPercent / 100);
  return afterTax;
}

console.log(calcTax(1000, 10));
console.log(calcTax(2000, 20));