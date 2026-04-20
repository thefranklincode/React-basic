// console.log("Start");

// function Chess() {
//   setTimeout(function () {
//     console.log("Chess game start at 04:00 PM")
//   }, 5000);
// }
// Chess();
// console.log("end")\


console.log("Start");

setTimeout(() => {
  console.log("Timeout 1");
  Promise.resolve().then(() => console.log("Promise inside Timeout"));
}, 0);

Promise.resolve().then(() => {
  console.log("Promise 1");
});

setTimeout(() => console.log("Timeout 2"), 0);

console.log("End");
console.log("test")
