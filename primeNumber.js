//1. Find bug, Fix it, Explain Issue and improve efficiency of below code.
function isPrime(n) {
  for (let i = 2; i < n; i++) {
    if (n % i === 0) {
      return true;
    }
  }

  return false;
}

//jo khud par divide ho or 1 par =(prime)
//lets first ignore all even numbers
//computation is still high if number is >= 3 digits
//using square root instead of integer n  >>> [concept from internet]

// console.time("Timer");

function isPrime(n) {
  if (n === 2) return true;
  if (n % 2 === 0) return false;
  for (let i = 3; i <= Math.sqrt(n); i += 2) {
    if (n % i === 0) {
      return false;
    }
  }
  return true;
}
console.log("1 is",isPrime(1))
console.log("2 is",isPrime(2))
console.log("3 is",isPrime(3))
console.log("4 is",isPrime(4))
console.log("5 is",isPrime(5))
console.log("9 is",isPrime(9))

// console.timeEnd("Timer");
