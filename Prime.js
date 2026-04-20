function isPrime(num) {
  if (num <= 1) {
    return false;
  }
  for (let i = 2; i < num; i++){
    if (num % i === 0) {
      return false;
    }
  }
  return true;
}

let number = 7

if(isPrime(number)) {
  console.log(number + " is a prime")
}
else {
  console.log(number + " ia not a prime")
}



// var n = [1, 34, 5, 66, 45, 33, 75, 64];

// for (var i = 0; i < n.length; i++){
//   console.log(n[i]);
// }

