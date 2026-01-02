//1-
// Array.prototype.first = function () {
//   return this[0];
// };

// console.log([10, 20, 30].first());

//2-
// String.prototype.reverse = function () {
//   return this.split("").reverse().join("");
// };

// console.log("Ibratbek".reverse());

 //3-
// function User(name, age) {
//   this.name = name;
//   this.age = age;
// }

// User.prototype.info = function () {
//   return Ism: ${this.name}, Yosh: ${this.age};
// };

// const u1 = new User("ibrat", 20);
// console.log(u1.info());

//4-
// const u2 = new User("Vali", 22);
// const u3 = new User("Hasan", 25);

// console.log(u2.info());
// console.log(u3.info());

//5-
// Array.prototype.myConcat = function (arr) {
//   return [...this, ...arr];
// };

// console.log([1, 2].myConcat([3, 4])); 

//6-
// Object.prototype.Keys = function () {
//   return Object.keys(this);
// };

// const obj = { a: 1, b: 2, c: 3 };
// console.log(obj.Keys()); 

//7-
// Object.prototype.sayHello = function () {
//   return "Hello Object";
// };

// const test = {};
// console.log(test.sayHello()); 


// delete Object.prototype.sayHello;

//8-
// String.prototype.capitalize = function () {
//   return this.charAt(0).toUpperCase() + this.slice(1);
// };

// console.log("javascript".capitalize()); 

//9-
// Array.prototype.last = function () {
//   return this[this.length - 1];
// };

// console.log([5, 6, 7].last()); 

//10-
// Object.prototype.isEmpty = function () {
//   return Object.keys(this).length === 0;
// };

// console.log({}.isEmpty());        
// console.log({ a: 1 }.isEmpty());  