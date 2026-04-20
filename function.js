//function statement & decleration

// function greet() {
//   console.log("hello")
// }
// greet();

//function expression

//     const a = function (add) {
//       console.log( "Hello");
//     }
// a();

//named function

  // const greet = function welcome(name) {
  //   console.log(name + " Always welcome you")
  // }

// greet("Yelarom vanga");
  
// first class function

    // function greet() { 
    //   console.log("Hello")
    // }
    // function welcome(fn) { 
    //   fn()
    // }

    // welcome(greet);
    
function outer() {
  return function () {
    console.log("Hello from inner");
  };
}
const result = outer()
result();
