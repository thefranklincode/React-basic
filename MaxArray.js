var n = [1, 34, 5, 66, 45, 33, 75, 64];

var maxValue = n[0];

for (var i = 0; i < n.length; i++) {

  // console.log("max "+maxValue)

  // console.log("n["+i+"] "+n[i]);

  if (n[i] > maxValue) {
    maxValue = n[i];
  }

}

console.log(maxValue)
