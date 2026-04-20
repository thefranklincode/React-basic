// function greet() {
//   console.log("Hello")
// }

// function execute(fn) {
//   fn()
// }
// execute(greet);


// setTimeout(function () {
//   console.log("Hello after 2 second")
// }, 2000)


// function x(y) {
//   console.log("x")
//   y();
// }

// x(function y() {
//   console.log("y")

// })
function buttonCount() {
  let count = 0;
  document.getElementById("clickMe").addEventListener("click", function xyz() {
    console.log("button clicked", ++count)
  });
}

buttonCount();