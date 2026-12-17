
const KEY = "jsquest-v1";
const PER = 10, PASS = 6;
const LEVEL_NAMES = ["Logging Basics","Variables: var & let","Hoisting & TDZ","Functions & Parameters","Function Hoisting","Arithmetic & Operators","Closures & Objects","null & undefined","Truthy & Falsy","Final Boss"];

const PROBLEMS = [
/* ---------- Level 1: Logging Basics ---------- */
{id:"A6",c:`console.log(a);
var a;`,a:["undefined"],e:"var declarations are hoisted and start as undefined, so logging before the line prints undefined."},
{id:"A1",c:`console.log("Hii");
var a1 = 20;
var a;
console.log(a);
console.log(a1);
console.log("End");`,a:["Hii","undefined","20","End"],e:"Strings print as they are. var a is hoisted with the value undefined, while a1 is assigned 20 before it is logged."},
{id:"A3",c:`debugger;
console.log("Start");
var a = 30;
console.log(a);
console.log("End");`,a:["Start","30","End"],e:"debugger only pauses when DevTools is open and prints nothing. The output follows the order of the lines."},
{id:"A10",c:`console.log("Start");
console.log("Hallo");
console.log(3 - 2);
var a1;
let a = 30;
a1 = 40;
console.log(a1);`,a:["Start","Hallo","1","40"],e:"3 - 2 is arithmetic, so it prints 1. a1 is declared with var and set to 40 before the last log."},
{id:"A4",c:`debugger;
console.log("Start");
let a;
console.log(a);`,a:["Start","undefined"],e:"A let declared without a value is undefined, not an error."},
{id:"A5",c:`a = 50;
console.log(a);
var a;
console.log(a);
a = 90;
console.log(a);`,a:["50","50","90"],e:"Assigning before a var declaration works because var is hoisted. The redeclaration does not reset the value."},
{id:"X1",c:`console.log(x);
var x = 5;
console.log(x);
var x = "JS";
console.log(x);`,a:["undefined","5","JS"],e:"The first log sees the hoisted undefined. Each later var assignment replaces the value."},
{id:"X2",c:`console.log(typeof y);
var y;
console.log(typeof y);`,a:["undefined","undefined"],e:"A hoisted var holds undefined, and typeof undefined is the string 'undefined'."},
{id:"X4",c:`var p = 1;
var p = 2;
console.log(p);`,a:["2"],e:"Redeclaring with var is allowed, so the later assignment wins."},
{id:"A11",c:`console.log(a);
var a = 20;
console.log(a);
var a;`,a:["undefined","20"],e:"Before the assignment a is undefined. The bare var a; afterwards does not reset it."},

/* ---------- Level 2: Variables: var & let ---------- */
{id:"A2",c:`var a;
console.log(a);
var a = 30;
console.log(a);
var a;
console.log(a);`,a:["undefined","30","30"],e:"Hoisting gives undefined first, then the assignment sets 30. A bare redeclaration keeps 30."},
{id:"A9",c:`let b;
console.log(b);
var c;
console.log(c);
b = 30;
c = 40;
console.log(b, c);`,a:["undefined","undefined","30 40"],e:"Both declarations start as undefined. The assignments set the values before the final log."},
{id:"A12",c:`var a = 10;
var b = a;
b++;
console.log(a, b);`,a:["10 11"],e:"b copies the number from a, not a reference, so incrementing b leaves a at 10."},
{id:"X5",c:`let q = 1;
{
  let q = 2;
  console.log(q);
}
console.log(q);`,a:["2","1"],e:"The inner let creates a separate q inside the block. The outer q is unchanged."},
{id:"Y12",c:`const arr = [1, 2, 3];
arr.push(4);
console.log(arr.length);`,a:["4"],e:"push changes the existing array in place, so its length becomes 4."},
{id:"Y13",c:`const obj = { a: 1 };
const copy = obj;
copy.a = 2;
console.log(obj.a);`,a:["2"],e:"Objects are copied by reference. copy and obj point to the same object."},
{id:"Y14",c:`let s = "hello";
s[0] = "H";
console.log(s);`,a:["hello"],e:"Strings are immutable. Assigning to an index does nothing in sloppy mode."},
{id:"Y19",c:`console.log("abc".length + [].length);`,a:["3"],e:"The string has 3 characters and the empty array has length 0, so the sum is 3."},
{id:"Y24",c:`let counter = 0;
const inc = () => counter++;
inc();
inc();
console.log(counter);`,a:["2"],e:"The arrow function changes the outer counter on each call, so it ends at 2."},
{id:"Y31",c:`let i = 0;
while (i < 3) {
  i++;
}
console.log(i);`,a:["3"],e:"The loop runs until i reaches 3, then stops."},

/* ---------- Level 3: Hoisting & TDZ ---------- */
{id:"A7",c:`console.log(a);
let a;`,a:["ReferenceError"],e:"let is in the temporal dead zone before its declaration, so reading it throws."},
{id:"A8",c:`var a;
a = b;
let b;
console.log(a, b);`,a:["ReferenceError"],e:"b is read at a = b while it is still in its dead zone, so execution stops before any log."},
{id:"X3",c:`console.log(typeof z);
let z = 1;`,a:["ReferenceError"],e:"typeof does not protect a let variable in its dead zone. It still throws."},
{id:"B1",c:`var a = 10;
let a1 = 15;
const a2 = 20;
{
  var b = 25;
  let b1 = 30;
  const b2 = 35;
}
console.log(a, a1, a2, b);
console.log(b1);`,a:["10 15 20 25","ReferenceError"],e:"var leaks out of the block, so b is 25 outside it. let b1 stays inside the block, so logging it throws."},
{id:"X6",c:`if (true) {
  var m = 7;
}
console.log(m);`,a:["7"],e:"var ignores block scope, so m is visible after the if."},
{id:"X7",c:`if (true) {
  let n = 7;
}
console.log(n);`,a:["ReferenceError"],e:"let is block-scoped. n does not exist outside the braces."},
{id:"X8",c:`for (var i = 0; i < 3; i++) {}
console.log(i);`,a:["3"],e:"The loop variable declared with var is function-scoped, so it stays at 3."},
{id:"X9",c:`for (let j = 0; j < 3; j++) {}
console.log(j);`,a:["ReferenceError"],e:"With let, j exists only inside the loop."},
{id:"B2",c:`function fun() {
  var c = 40;
  let c1 = 45;
  const c2 = 50;
}
fun();
console.log(c);`,a:["ReferenceError"],e:"c is local to fun, so the outer log cannot see it."},
{id:"C4",c:`function demo(p1, p2) {
  console.log(p1, p2);
}
demo();`,a:["undefined undefined"],e:"Missing arguments become undefined for each parameter."},

/* ---------- Level 4: Functions & Parameters ---------- */
{id:"C1",c:`function sum(a, b) {
  console.log(a + b);
}
let result = sum(10, 20);
console.log(result);`,a:["30","undefined"],e:"sum logs 30 but has no return statement, so result is undefined."},
{id:"C2",c:`function sum(a, b) {
  return a + b;
}
let op = sum(10, 15);
console.log(op);
console.log(sum(30, 40));`,a:["25","70"],e:"A returned value is handed back to the caller, so both logs show the sums."},
{id:"C3",c:`function demo(p1, p2) {
  console.log(p1, p2);
}
demo(10, 20, 30, 40, 50);`,a:["10 20"],e:"Extra arguments are ignored because the function has only two parameters."},
{id:"C5",c:`let a = 10;
function demo(b) {
  console.log(a + b);
}
demo(20);`,a:["30"],e:"demo reads a from the outer scope and adds the argument 20."},
{id:"X10",c:`function greet(name) {
  return "Hi " + name;
}
console.log(greet("Ravi"));`,a:["Hi Ravi"],e:"The function returns the joined string, and console.log prints it."},
{id:"X11",c:`function f(a, b = 5) {
  console.log(a, b);
}
f(1);
f(1, undefined);
f(1, null);`,a:["1 5","1 5","1 null"],e:"A default value applies when the argument is undefined, but not when it is null."},
{id:"X12",c:`function count() {
  return arguments.length;
}
console.log(count(1, 2, 3));`,a:["3"],e:"arguments holds every argument passed, even without named parameters."},
{id:"X13",c:`function mul(a, b) {
  return a * b;
}
console.log(mul(3));`,a:["NaN"],e:"b is undefined, and 3 * undefined is NaN."},
{id:"X14",c:`console.log(typeof hello);
var hello = function () {};
console.log(typeof hello);`,a:["undefined","function"],e:"The var is hoisted as undefined, then becomes a function when the assignment runs."},
{id:"D3",c:`let a = function () {
  console.log("Anonymous");
};
a();`,a:["Anonymous"],e:"A function expression is stored in a and called like any other function."},

/* ---------- Level 5: Function Hoisting ---------- */
{id:"D1",c:`demo();
function demo() {
  console.log("hello");
}
demo();
function demo() {
  console.log("hii");
}
demo();`,a:["hii","hii","hii"],e:"Function declarations are hoisted, and the last one with the same name replaces the earlier one for every call."},
{id:"D2",c:`sum(10, 20);
function sum(a, b) {
  console.log(a + b);
}
sum(5, 10);
function sum() {
  console.log("sum function");
}
sum(20, 30);
let sum1 = function sum() {
  console.log("sum function");
};
sum1();`,a:["sum function","sum function","sum function","sum function"],e:"The second declaration replaces the first before any code runs. The named function expression also logs sum function."},
{id:"E1",c:`(function sum() {
  return 20;
})();
var sum = 30;
console.log(sum);`,a:["30"],e:"The name sum inside the IIFE is local to that expression, so the outer var sum is 30."},
{id:"E3",c:`let sqr = (a) => {
  return a * a;
};
let sum = (a, b) => a + b;
console.log(sqr(5));
console.log(sum(5, 10));`,a:["25","15"],e:"Arrow functions work like regular functions here: 5 * 5 is 25 and 5 + 10 is 15."},
{id:"X15",c:`console.log(typeof hi);
function hi() {}`,a:["function"],e:"Function declarations are hoisted completely, so hi is already a function before its line."},
{id:"X16",c:`let f1 = function () {
  return 1;
};
let f2 = f1;
console.log(f1 === f2);`,a:["true"],e:"f2 holds the same function object, so strict equality is true."},
{id:"X17",c:`var fn = function fact(n) {
  return n <= 1 ? 1 : n * fact(n - 1);
};
console.log(fn(4));`,a:["24"],e:"The name fact is visible inside the function, so it can call itself: 4 * 3 * 2 * 1 = 24."},
{id:"X18",c:`const greet = () => ({ msg: "hello" });
console.log(greet().msg);`,a:["hello"],e:"The parentheses make the arrow function return an object literal."},
{id:"X19",c:`(() => {
  console.log("A");
})();
(function () {
  console.log("B");
}());`,a:["A","B"],e:"Both are immediately invoked functions, so each runs once in order."},
{id:"X21",c:`const nums = [1, 2, 3].map((n) => n * 2);
console.log(nums);`,a:["[2,4,6]"],e:"map returns a new array with each item doubled. The spaces in the printed array do not matter here."},

/* ---------- Level 6: Arithmetic & Operators ---------- */
{id:"X20",c:`const add = (a) => (b) => a + b;
console.log(add(2)(3));`,a:["5"],e:"add(2) returns a function that adds 3 to 2."},
{id:"X22",c:`console.log(5 + "5");
console.log(5 - "2");
console.log("5" * "2");`,a:["55","3","10"],e:"+ with a string joins the text, while - and * convert strings to numbers."},
{id:"X23",c:`let x = 5;
x += 3;
x *= 2;
console.log(x);`,a:["16"],e:"5 + 3 is 8, then 8 * 2 is 16."},
{id:"X24",c:`console.log(10 / 0);
console.log(0 / 0);`,a:["Infinity","NaN"],e:"A positive number divided by zero is Infinity. 0 / 0 has no number result, so it is NaN."},
{id:"X25",c:`console.log(typeof NaN);
console.log(NaN === NaN);`,a:["number","false"],e:"NaN has the type number and is never equal to anything, including itself."},
{id:"Y4",c:`console.log([] + []);`,a:[""],e:"Both arrays become empty strings, so the result is an empty string and the line is blank."},
{id:"Y5",c:`console.log([1, 2] + [3]);`,a:["1,23"],e:"Arrays turn into comma-separated strings, so [1, 2] becomes '1,2' and joins with '3'."},
{id:"Y6",c:`console.log(typeof typeof 1);`,a:["string"],e:"typeof 1 is the string 'number', and typeof of any string is string."},
{id:"Y7",c:`console.log(2 ** 3 ** 2);`,a:["512"],e:"Exponentiation is right-associative: 3 ** 2 = 9 first, then 2 ** 9 = 512."},
{id:"Y8",c:`console.log(7 % -3);`,a:["1"],e:"The remainder takes the sign of the left operand, so 7 % -3 is 1."},

/* ---------- Level 7: Closures & Objects ---------- */
{id:"F1",c:`let a = 10;
console.log(++a == a);
console.log(a == a++);
console.log(++a == a++);`,a:["true","true","true"],e:"++a increases before it is read, while a++ returns the old value and increases after. Each comparison uses the values at that moment."},
{id:"F2",c:`let a = 10;
let b = a++;
console.log(a + b);`,a:["21"],e:"b gets the old value 10 and a becomes 11, so 11 + 10 = 21."},
{id:"F3",c:`let a = 10;
const b = 20;
console.log((b++) + (++a));`,a:["TypeError"],e:"b is const, so b++ tries to reassign it and throws a TypeError."},
{id:"F4",c:`var a = 10;
var b = a;
console.log(b == a);
console.log("10" == 10);`,a:["true","true"],e:"Loose equality converts the string '10' to the number 10, so both comparisons are true."},
{id:"Y20",c:`for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i));
}`,a:["0","1","2"],e:"let creates a new i for each pass, so every callback keeps its own value. The timers run after the loop."},
{id:"Y21",c:`var fns = [];
for (var k = 0; k < 2; k++) {
  fns.push(() => k);
}
console.log(fns[0]());`,a:["2"],e:"var shares one k. After the loop k is 2, so every saved function returns 2."},
{id:"Y22",c:`console.log(typeof function () {});`,a:["function"],e:"Functions report the typeof value function."},
{id:"Y23",c:`console.log(typeof class {});`,a:["function"],e:"Classes are functions under the hood, so typeof returns function."},
{id:"Y25",c:`function outer() {
  let t = 1;
  return function () {
    return ++t;
  };
}
const f = outer();
f();
console.log(f());`,a:["3"],e:"The inner function keeps t alive. The first call makes it 2 and the second makes it 3."},
{id:"Y26",c:`const person = {
  name: "Asha",
  greet() {
    return "Hi " + this.name;
  }
};
console.log(person.greet());`,a:["Hi Asha"],e:"When a method is called through an object, this refers to that object."},

/* ---------- Level 8: null & undefined ---------- */
{id:"G1",c:`console.log(null == undefined);
console.log(null === undefined);
console.log(null == null);
console.log(undefined == undefined);
console.log(null == 0);`,a:["true","false","true","true","false"],e:"null and undefined are loosely equal only to each other. The == check does not convert null to 0."},
{id:"G2",c:`console.log(undefined == 0);
console.log(null >= 0);
console.log(null > 0);
console.log(null <= 0);`,a:["false","true","false","true"],e:"Relational operators turn null into 0, so >= and <= are true and > is false. With == it is still false."},
{id:"X26",c:`let u;
console.log(u);`,a:["undefined"],e:"A let declared without a value holds undefined."},
{id:"X27",c:`let n = null;
console.log(typeof n);`,a:["object"],e:"typeof null is 'object', a long-standing JavaScript quirk."},
{id:"X28",c:`console.log(null + 1);
console.log(undefined + 1);`,a:["1","NaN"],e:"null becomes 0 in arithmetic, while undefined becomes NaN."},
{id:"X29",c:`console.log(null ?? "default");
console.log(undefined || "fallback");`,a:["default","fallback"],e:"?? falls back only for null or undefined, while || falls back for any falsy value."},
{id:"Y10",c:`console.log(Number("12px"));
console.log(parseInt("12px"));`,a:["NaN","12"],e:"Number needs the whole string to be numeric, while parseInt reads the leading digits."},
{id:"Y11",c:`console.log(Boolean(new Boolean(false)));`,a:["true"],e:"Any object is truthy, even a Boolean object that wraps false."},
{id:"Y28",c:`console.log(null == false);`,a:["false"],e:"null only loosely equals null and undefined, so it is not equal to false."},
{id:"Y32",c:`console.log(String(null) + 1);`,a:["null1"],e:"String(null) is the text 'null', and joining it with 1 gives 'null1'."},

/* ---------- Level 9: Truthy & Falsy ---------- */
{id:"H1",c:`console.log(false == 0);
console.log(true == 1);
console.log(true == 2);
console.log(false == "");
console.log(false == "0");
console.log(true == "1");`,a:["true","true","false","true","true","true"],e:"Under ==, booleans become 1 or 0 and strings become numbers. '' and '0' both become 0, so false equals both."},
{id:"H2",c:`console.log("" == 0);
console.log("" === 0);
console.log("" == false);
console.log("" == null);`,a:["true","false","true","false"],e:"An empty string becomes 0 under ==, so it matches 0 and false. === fails on type, and null equals only null and undefined."},
{id:"H3",c:`console.log([] == false);
console.log([] == 0);
console.log([] == "");
console.log([1] == 1);`,a:["true","true","true","true"],e:"[] becomes '' and then 0. [1] becomes '1' and then 1."},
{id:"X30",c:`if ("0") {
  console.log("yes");
} else {
  console.log("no");
}`,a:["yes"],e:"'0' is a non-empty string, so it is truthy. Only the empty string is falsy among strings."},
{id:"X31",c:`if ([]) {
  console.log("out2");
}`,a:["out2"],e:"An empty array is an object, and objects are always truthy."},
{id:"X32",c:`console.log(!!NaN);
console.log(!!"false");`,a:["false","true"],e:"NaN is falsy, but any non-empty string is truthy, even 'false'."},
{id:"X33",c:`console.log(0 || "" || "x");
console.log(1 && 0 && 5);`,a:["x","0"],e:"|| returns the first truthy value. && returns the first falsy value."},
{id:"Y1",c:`let a = 5;
let b = "5";
console.log(a == b);
console.log(a === b);`,a:["true","false"],e:"== converts the string to a number, while === also requires the same type."},
{id:"Y3",c:`console.log(1 < 2 < 3);
console.log(3 > 2 > 1);`,a:["true","false"],e:"1 < 2 is true, then true < 3 is 1 < 3, which is true. 3 > 2 is true, then true > 1 is 1 > 1, which is false."},
{id:"Y29",c:`console.log(!!"" === false);`,a:["true"],e:"!! turns the empty string into false, so the strict check passes."},

/* ---------- Level 10: Final Boss ---------- */
{id:"E2",c:`(function demo() {
  console.log("out1");
})();
demo();`,a:["out1","ReferenceError"],e:"A named function expression's name is visible only inside its own body, so demo() outside throws."},
{id:"H4",c:`console.log({} + []);
console.log(true + true);
console.log(true + false);
console.log(false + false);
console.log(typeof null);`,a:["[object Object]","2","1","0","object"],e:"An object turns into the text [object Object] when added. Booleans become 1 or 0 in addition, and typeof null is 'object'."},
{id:"Y2",c:`console.log("b" + "a" + +"a" + "a");`,a:["baNaNa"],e:"+'a' is NaN, and the concatenation builds 'ba' + 'NaN' + 'a'."},
{id:"Y9",c:`console.log(0.1 + 0.2 === 0.3);`,a:["false"],e:"Binary floating-point gives 0.1 + 0.2 = 0.30000000000000004, which is not equal to 0.3."},
{id:"Y15",c:`const x = [1, 2];
x = [3];
console.log(x);`,a:["TypeError"],e:"const blocks reassignment, so the second line throws before anything is logged. Changing the contents of the array would be allowed."},
{id:"Y16",c:`console.log([10, 9, 1].sort());`,a:["[1,10,9]"],e:"The default sort compares items as strings, so '10' comes before '9'."},
{id:"Y17",c:`console.log(Math.max());`,a:["-Infinity"],e:"With no arguments, Math.max returns -Infinity."},
{id:"Y18",c:`console.log([1, 2, 3].indexOf(4));`,a:["-1"],e:"indexOf returns -1 when the value is not found."},
{id:"Y27",c:`console.log("5" - - "2");`,a:["7"],e:"The first minus subtracts and the second negates, so 5 - (-2) = 7."},
{id:"Y30",c:`console.log(Array.isArray([]) && typeof [] === "object");`,a:["true"],e:"Array.isArray confirms the array, and typeof an array is 'object'."},
/* ---------- added: event loop, this, classes, modern syntax, built-ins ---------- */
{id:"EL1",c:`console.log("A");
setTimeout(() => console.log("B"));
Promise.resolve().then(() => console.log("C"));
console.log("D");`,a:["A","D","C","B"],e:"Synchronous code runs first. Promise callbacks (microtasks) run next, and setTimeout callbacks run last."},
{id:"EL2",c:`setTimeout(() => console.log("timeout"), 0);
Promise.resolve().then(() => console.log("promise"));
queueMicrotask(() => console.log("micro"));
console.log("sync");`,a:["sync","promise","micro","timeout"],e:"Microtasks run in the order they were queued, and both run before the timer callback."},
{id:"EL3",c:`async function f() {
  console.log("f start");
  await null;
  console.log("f after await");
}
f();
console.log("end");`,a:["f start","end","f after await"],e:"await pauses the function and queues the rest as a microtask, so the code after f() runs first."},
{id:"EL4",c:`Promise.resolve(1)
  .then(x => x + 1)
  .then(x => { console.log(x); return x * 10; })
  .then(x => console.log(x));`,a:["2","20"],e:"Each then receives the value returned by the previous one: 1 becomes 2, then 20."},
{id:"EL5",c:`setTimeout(() => console.log("t1"));
Promise.resolve().then(() => {
  console.log("p1");
  setTimeout(() => console.log("t2"));
});
console.log("s");`,a:["s","p1","t1","t2"],e:"The promise callback runs before any timer. A timer created inside it waits its turn behind t1."},
{id:"TH2",c:`"use strict";
const obj = {
  name: "obj",
  reg() { return this.name; }
};
const f = obj.reg;
console.log(f());`,a:["TypeError"],e:"Copying the method out loses its receiver. In strict mode this is undefined, so reading this.name throws."},
{id:"TH3",c:`const timer = {
  seconds: 5,
  start() {
    setTimeout(() => console.log(this.seconds));
  }
};
timer.start();`,a:["5"],e:"The arrow function takes this from start(), which was called on timer, so it reads 5."},
{id:"TH4",c:`const timer = {
  seconds: 5,
  start() {
    setTimeout(function () { console.log(this.seconds); });
  }
};
timer.start();`,a:["undefined"],e:"A plain function passed to setTimeout gets its own this, not timer. Here this.seconds is undefined."},
{id:"CL1",c:`class Animal {
  speak() { return "..."; }
}
class Dog extends Animal {
  speak() { return "Woof " + super.speak(); }
}
console.log(new Dog().speak());`,a:["Woof ..."],e:"Dog overrides speak, and super.speak() calls the parent version and adds its result."},
{id:"CL2",c:`function Person(name) { this.name = name; }
Person.prototype.hi = function () { return "hi " + this.name; };
const p = new Person("Ana");
console.log(p.hasOwnProperty("hi"), p.hi());`,a:["false hi Ana"],e:"hi lives on Person.prototype, not on the instance, so hasOwnProperty is false. The method still works through the prototype chain."},
{id:"CL3",c:`const c = {
  _n: 3,
  get double() { return this._n * 2; }
};
console.log(c.double);`,a:["6"],e:"A getter runs when the property is read, so c.double calls the function and returns 6."},
{id:"MS1",c:`const { a = 1, b = 2 } = { a: undefined, b: null };
console.log(a, b);`,a:["1 null"],e:"A destructuring default applies only when the value is undefined. null is kept, so b stays null."},
{id:"MS2",c:`const user = { profile: null };
console.log(user.profile?.name ?? "none");
console.log(user.settings?.theme);`,a:["none","undefined"],e:"Optional chaining stops at null or undefined and returns undefined. ?? then supplies the fallback."},
{id:"MS3",c:`const a = [1, 2];
const b = [...a, 3];
b[0] = 9;
console.log(a[0], b.length);`,a:["1 3"],e:"Spread copies the items into a new array. Changing b does not change a."},
{id:"BI1",c:`const s = new Set([1, 1, "1", 2]);
console.log(s.size);`,a:["3"],e:"A Set keeps one copy of each value. The number 1 and the string '1' are different values."},
{id:"BI2",c:`const m = new Map();
m.set(NaN, "a");
m.set(NaN, "b");
console.log(m.size, m.get(NaN));`,a:["1 b"],e:"Map treats NaN as the same key, so the second set replaces the first."},
{id:"BI3",c:`console.log([1, 2, 3].reduce((acc, n) => acc + n));
console.log([].reduce((acc, n) => acc + n, 10));`,a:["6","10"],e:"reduce without an initial value starts from the first item. An empty array returns the initial value, 10."},
{id:"BI4",c:`console.log(JSON.stringify({ a: undefined, b: () => 1, c: 2 }));`,a:['{"c":2}'],e:"JSON.stringify drops undefined values and functions, keeping only the properties it can represent."},
{id:"BI5",c:`"use strict";
const o = Object.freeze({ x: 1 });
o.x = 2;`,a:["TypeError"],e:"Object.freeze stops changes to existing properties. In strict mode, trying to change one throws a TypeError."},
{id:"GN1",c:`function* gen() {
  yield 1;
  yield 2;
}
const g = gen();
console.log(g.next().value, g.next().value, g.next().done);`,a:["1 2 true"],e:"Each next() runs the generator up to the next yield. After two yields, the third call finishes with done set to true."},
{id:"SY1",c:`console.log(typeof Symbol("x"));`,a:["symbol"],e:"Symbol creates a unique primitive value, and typeof reports it as 'symbol'."}
];

/* ---------- JavaScript Pro: 500 problems, 50 levels ---------- */
const PRO = [{"id": "P001", "tag": "scope", "c": "function makeCounter(){ let n = 0; return () => ++n; }\nconst c1 = makeCounter(), c2 = makeCounter();\nc1(); c1();\nconsole.log(c1(), c2());", "a": ["3 1"], "e": "Each call to makeCounter creates a separate n, so the first counter has run three times and the second once."}, {"id": "P002", "tag": "scope", "c": "let x = \"outer\";\nfunction show(){ console.log(x); }\nfunction test(){ let x = \"inner\"; show(); }\ntest();", "a": ["outer"], "e": "Functions look up variables where they were written, not where they are called, so show reads the outer x."}, {"id": "P003", "tag": "scope", "c": "const adders = [];\nfor (let i = 0; i < 3; i++) adders.push(n => n + i);\nconsole.log(adders[0](10), adders[2](10));", "a": ["10 12"], "e": "A let in a for loop creates a fresh binding for each pass, so each closure keeps its own i."}, {"id": "P004", "tag": "scope", "c": "function once(fn){\n  let done = false, result;\n  return (...a) => { if (!done) { done = true; result = fn(...a); } return result; };\n}\nconst init = once(x => { console.log(\"init\", x); return x * 2; });\nconsole.log(init(4));\nconsole.log(init(9));", "a": ["init 4", "8", "8"], "e": "once runs the function on the first call only, then returns the saved result on every later call."}, {"id": "P005", "tag": "scope", "c": "let a = 1;\n{\n  console.log(a);\n  let a = 2;\n}", "a": ["ReferenceError"], "e": "The inner let a exists from the start of its block, so reading it before its line throws a ReferenceError."}, {"id": "P006", "tag": "scope", "c": "function f(a, b = () => a) {\n  a = 5;\n  return b();\n}\nconsole.log(f(1));", "a": ["5"], "e": "The default function closes over the parameter a, and the body changes that same binding to 5."}, {"id": "P007", "tag": "scope", "c": "var v = \"global\";\nfunction g(){ console.log(v); var v = \"local\"; console.log(v); }\ng();", "a": ["undefined", "local"], "e": "var is hoisted to the top of g, so the first log sees a local v that has no value yet."}, {"id": "P008", "tag": "scope", "c": "const obj = {\n  count: 0,\n  inc: function () { return () => ++this.count; }\n};\nconst f = obj.inc();\nf(); f();\nconsole.log(obj.count);", "a": ["2"], "e": "The arrow function takes this from inc, which was called on obj, so it updates obj.count."}, {"id": "P009", "tag": "scope", "c": "function outer(){\n  return typeof inner;\n  function inner(){}\n}\nconsole.log(outer());", "a": ["function"], "e": "Function declarations are hoisted with their bodies, so inner exists before the return runs."}, {"id": "P010", "tag": "scope", "c": "let n = 0;\nfunction bump(){ n++; return n; }\nconsole.log(bump(), bump(), n);", "a": ["1 2 2"], "e": "Arguments are evaluated left to right, so the two bumps return 1 and 2 before the final n is read."}, {"id": "P011", "tag": "scope", "c": "const counter = (() => {\n  let count = 0;\n  return { add() { count += 2; }, get() { return count; } };\n})();\ncounter.add(); counter.add();\nconsole.log(counter.get());", "a": ["4"], "e": "The count variable is private to the IIFE and is reachable only through the returned methods."}, {"id": "P012", "tag": "scope", "c": "var x = 1;\nif (true) { var x = 2; }\nconsole.log(x);", "a": ["2"], "e": "var ignores block boundaries, so the assignment inside the if changes the same x."}, {"id": "P013", "tag": "scope", "c": "const fns = [1, 2, 3].map(n => () => n * 10);\nconsole.log(fns[1]());", "a": ["20"], "e": "Each arrow function keeps the n from its own map call, so the second one returns 2 times 10."}, {"id": "P014", "tag": "scope", "c": "function make(){ return function named(){ return typeof named; }; }\nconsole.log(make()());", "a": ["function"], "e": "A named function expression can refer to its own name inside its body."}, {"id": "P015", "tag": "scope", "c": "function f(){ return g(); }\nfunction g(){ return h(); }\nvar h = () => \"ok\";\nconsole.log(f());", "a": ["ok"], "e": "h is assigned before f is called, so the chain of calls finds it and returns ok."}, {"id": "P016", "tag": "scope", "c": "let fn = () => typeof value;\nlet value = 1;\nconsole.log(fn());", "a": ["number"], "e": "value is read when fn is called, after its let line has run, so no error occurs."}, {"id": "P017", "tag": "scope", "c": "function curry(a){ return b => c => a + b + c; }\nconsole.log(curry(1)(2)(3));", "a": ["6"], "e": "Each returned arrow function remembers the arguments from the outer calls."}, {"id": "P018", "tag": "scope", "c": "let count = 0;\nconst handlers = {};\nfor (const name of [\"a\", \"b\"]) {\n  handlers[name] = () => name + count;\n}\ncount = 5;\nconsole.log(handlers.a(), handlers.b());", "a": ["a5 b5"], "e": "The closures read count when they are called, so both see 5, while each keeps its own name."}, {"id": "P019", "tag": "scope", "c": "function outer(){\n  let x = 1;\n  function inner(){ x++; }\n  inner(); inner();\n  return x;\n}\nconsole.log(outer());", "a": ["3"], "e": "inner changes the x of outer, because it closes over that variable."}, {"id": "P020", "tag": "scope", "c": "const x = 10;\nfunction f(){\n  const x = 20;\n  return () => x;\n}\nconsole.log(f()());", "a": ["20"], "e": "The returned arrow function finds the nearest x, which is the one inside f."}, {"id": "P021", "tag": "scope", "c": "switch (1) {\n  case 1:\n    let msg = \"one\";\n    console.log(msg);\n    break;\n}\nconsole.log(typeof msg);", "a": ["one", "undefined"], "e": "A let inside a switch belongs to the whole switch block, so after the block msg is not defined and typeof returns undefined."}, {"id": "P022", "tag": "scope", "c": "{\n  function hi(){ return \"block\"; }\n}\nconsole.log(typeof hi);", "a": ["function"], "e": "In sloppy mode a function declared in a block also gets a copy in the enclosing scope once the block runs."}, {"id": "P023", "tag": "scope", "c": "const user = { name: \"Ana\", greet() { return () => this.name; } };\nconst g = user.greet();\nconsole.log(g());", "a": ["Ana"], "e": "The arrow function keeps this from greet, which was called on user, so it returns the name."}, {"id": "P024", "tag": "scope", "c": "let total = 0;\nconst add = n => total += n;\nadd(5); add(10);\nconsole.log(total);", "a": ["15"], "e": "The arrow function changes the outer total each time it runs."}, {"id": "P025", "tag": "scope", "c": "function makeList(){\n  const items = [];\n  return { push: x => items.push(x), size: () => items.length };\n}\nconst l = makeList();\nl.push(\"a\"); l.push(\"b\");\nconsole.log(l.size());", "a": ["2"], "e": "items is private to makeList, and both methods share it through closure."}, {"id": "P026", "tag": "scope", "c": "function f(x){\n  if (x > 0) { var y = \"pos\"; }\n  return y;\n}\nconsole.log(f(1), f(-1));", "a": ["pos undefined"], "e": "var y is hoisted to the top of f, so when the if is skipped y is still undefined."}, {"id": "P027", "tag": "scope", "c": "const arr = [];\nfor (var i = 0; i < 2; i++) {\n  let j = i * 2;\n  arr.push(() => j);\n}\nconsole.log(arr[0](), arr[1]());", "a": ["0 2"], "e": "Each block-scoped j keeps the value it had in its own pass through the loop."}, {"id": "P028", "tag": "scope", "c": "function greet(name = \"guest\") {\n  return \"hi \" + name;\n}\nconsole.log(greet(), greet(undefined), greet(null));", "a": ["hi guest hi guest hi null"], "e": "A default applies to undefined only, so null is kept and becomes the text null."}, {"id": "P029", "tag": "scope", "c": "function pipe(...fns){ return x => fns.reduce((v, f) => f(v), x); }\nconsole.log(pipe(x => x + 1, x => x * 2)(3));", "a": ["8"], "e": "pipe passes each result into the next function, so 3 becomes 4 and then 8."}, {"id": "P030", "tag": "scope", "c": "let a = \"A\";\nfunction outer(){\n  console.log(a);\n  var a = \"B\";\n}\nouter();", "a": ["undefined"], "e": "var a inside outer is hoisted and shadows the outer a from the top of the function, so it is undefined when logged."}, {"id": "P031", "tag": "scope", "c": "function counterFactory(){\n  let c = 0;\n  return { up: () => ++c, down: () => --c };\n}\nconst k = counterFactory();\nk.up(); k.up(); k.down();\nconsole.log(k.up());", "a": ["2"], "e": "Both methods share the same c, so the value goes 1, 2, 1, then 2."}, {"id": "P032", "tag": "scope", "c": "var fn = function () { return typeof fn; };\nconsole.log(fn());", "a": ["function"], "e": "The variable fn holds the function when it runs, so typeof fn is function."}, {"id": "P033", "tag": "scope", "c": "function outer(){\n  const msg = \"closed\";\n  return function () {\n    return msg.toUpperCase();\n  };\n}\nconst get = outer();\nconsole.log(get());", "a": ["CLOSED"], "e": "The inner function keeps msg alive after outer has returned, and toUpperCase changes the text."}, {"id": "P034", "tag": "scope", "c": "const x = \"global\";\nconst obj = {\n  x: \"object\",\n  regular() { return this.x; },\n  arrow: () => typeof x\n};\nconsole.log(obj.regular(), obj.arrow());", "a": ["object string"], "e": "Regular methods use this, which is obj here, while the arrow property looks up the outer x."}, {"id": "P035", "tag": "scope", "c": "function run(){\n  let steps = [];\n  const add = s => steps.push(s);\n  add(\"a\"); add(\"b\");\n  return steps.join(\"-\");\n}\nconsole.log(run());", "a": ["a-b"], "e": "The closure adds to the steps array that run created, and join puts it into text."}, {"id": "P036", "tag": "scope", "c": "function counter(){\n  let n = 0;\n  return { next: () => n++, peek: () => n };\n}\nconst c = counter();\nc.next(); c.next();\nconsole.log(c.peek());", "a": ["2"], "e": "next uses post-increment on the shared n, so after two calls peek reads 2."}, {"id": "P037", "tag": "scope", "c": "function f(){ \"use strict\"; return this; }\nconsole.log(f() === undefined);", "a": ["true"], "e": "In strict mode a plain function call gets this as undefined."}, {"id": "P038", "tag": "scope", "c": "const make = () => {\n  let secret = 42;\n  return { reveal: () => secret, change: v => { secret = v; } };\n};\nconst box = make();\nbox.change(7);\nconsole.log(box.reveal());", "a": ["7"], "e": "change updates the secret that reveal reads, because both closed over the same variable."}, {"id": "P039", "tag": "scope", "c": "var a = 1;\nfunction f(){\n  a = 2;\n  return a;\n}\nconsole.log(f(), a);", "a": ["2 2"], "e": "Without a declaration inside f, the assignment changes the outer var a."}, {"id": "P040", "tag": "scope", "c": "function outer(){\n  return inner();\n  function inner(){ return typeof mid; }\n  var mid = 1;\n}\nconsole.log(outer());", "a": ["undefined"], "e": "mid is declared with var, so it exists as undefined when inner runs."}, {"id": "P041", "tag": "scope", "c": "const list = [];\nfor (const k in { a: 1, b: 2 }) list.push(() => k);\nconsole.log(list[0](), list[1]());", "a": ["a b"], "e": "for...in gives const k a new binding each pass, so each closure keeps its own key."}, {"id": "P042", "tag": "scope", "c": "let s = \"x\";\nconst f = () => { s += \"y\"; return s; };\nconsole.log(f(), f());", "a": ["xy xyy"], "e": "Each call adds y to the same outer s, so the values grow each time."}, {"id": "P043", "tag": "scope", "c": "function make(n){\n  return function(){ return n-- ; };\n}\nconst dec = make(3);\nconsole.log(dec(), dec(), dec());", "a": ["3 2 1"], "e": "The post-decrement returns the old value, so the saved n goes 3, 2, 1."}, {"id": "P044", "tag": "scope", "c": "function f(){\n  try { return \"try\"; }\n  finally { console.log(\"finally\"); }\n}\nconsole.log(f());", "a": ["finally", "try"], "e": "finally runs before the function returns its value, so its log comes first."}, {"id": "P045", "tag": "scope", "c": "const greeting = \"hi\";\nfunction say(){\n  return greeting;\n}\n{\n  const greeting = \"yo\";\n  console.log(say());\n}", "a": ["hi"], "e": "say uses the greeting from where it was written, not the one from the block where it was called."}, {"id": "P046", "tag": "scope", "c": "function f(){\n  let x = 1;\n  { let x = 2; }\n  return x;\n}\nconsole.log(f());", "a": ["1"], "e": "The x inside the block is a separate variable, so the function returns the original 1."}, {"id": "P047", "tag": "scope", "c": "let log = [];\nconst tag = t => (s => log.push(t + s));\ntag(\"a\")(\"1\");\ntag(\"b\")(\"2\");\nconsole.log(log.join(\",\"));", "a": ["a1,b2"], "e": "Each inner function writes to the shared log array with its own prefix."}, {"id": "P048", "tag": "scope", "c": "function make(){\n  let v = 0;\n  return { get value(){ return v; }, set value(x){ v = x * 2; } };\n}\nconst m = make();\nm.value = 4;\nconsole.log(m.value);", "a": ["8"], "e": "The setter stores double the assigned value in the hidden variable, and the getter reads it back."}, {"id": "P049", "tag": "scope", "c": "var x = \"a\";\n(function(){\n  console.log(x);\n  var x = \"b\";\n})();", "a": ["undefined"], "e": "The var x inside the function is hoisted, so the log sees undefined before the assignment."}, {"id": "P050", "tag": "scope", "c": "function f(){ return arguments.length; }\nconsole.log(f(1, 2), f());", "a": ["2 0"], "e": "arguments holds the values passed in, so the count is 2 for the first call and 0 for the second."}, {"id": "P051", "tag": "scope", "c": "const f = (a, b) => {\n  return arguments;\n};\nvar arguments = \"outer\";\nconsole.log(f(1));", "a": ["outer"], "e": "Arrow functions have no arguments of their own, so the name refers to the outer variable."}, {"id": "P052", "tag": "scope", "c": "let counter = 0;\nconst next = () => counter++;\nnext(); next(); next();\nconsole.log(counter);", "a": ["3"], "e": "The post-increment inside the closure updates the shared counter three times."}, {"id": "P053", "tag": "scope", "c": "function makeAdder(x){\n  return function(y){ x += y; return x; };\n}\nconst add5 = makeAdder(5);\nconsole.log(add5(1), add5(1));", "a": ["6 7"], "e": "The captured x changes on each call, so the second result builds on the first."}, {"id": "P054", "tag": "scope", "c": "function f(){\n  const result = [];\n  for (var i = 0; i < 3; i++) {\n    result.push(function(){ return i; });\n  }\n  return result.map(g => g());\n}\nconsole.log(f().join(\" \"));", "a": ["3 3 3"], "e": "All three functions share one var i, which is 3 when they run."}, {"id": "P055", "tag": "scope", "c": "let v = \"module\";\nfunction show(){ return v; }\nv = \"changed\";\nconsole.log(show());", "a": ["changed"], "e": "show reads v when called, so it sees the latest assignment."}, {"id": "P056", "tag": "scope", "c": "const o = {\n  n: 1,\n  nested: {\n    n: 2,\n    get() { return this.n; }\n  }\n};\nconsole.log(o.nested.get());", "a": ["2"], "e": "this refers to the object the method was called on, which is nested here."}, {"id": "P057", "tag": "scope", "c": "function outer(){\n  var a = 1;\n  function middle(){\n    var b = 2;\n    return function inner(){ return a + b; };\n  }\n  return middle()();\n}\nconsole.log(outer());", "a": ["3"], "e": "The innermost function reads a from outer and b from middle, so the result is their sum."}, {"id": "P058", "tag": "scope", "c": "function f(){ return x; }\nvar x = \"first\";\nx = \"second\";\nconsole.log(f());", "a": ["second"], "e": "f reads the global x when it runs, so it sees the most recent value."}, {"id": "P059", "tag": "scope", "c": "function pick(flag){\n  if (flag) { let v = \"yes\"; return v; }\n  return typeof v;\n}\nconsole.log(pick(true), pick(false));", "a": ["yes undefined"], "e": "v exists only inside the if block, so the second call finds no variable named v."}, {"id": "P060", "tag": "scope", "c": "const make = name => {\n  return () => \"hello \" + name;\n};\nconst hi = make(\"Ravi\");\nconsole.log(hi());", "a": ["hello Ravi"], "e": "The returned arrow function keeps the name passed to make."}, {"id": "P061", "tag": "scope", "c": "var count = 0;\nfunction a(){ count++; }\nfunction b(){ count += 10; }\na(); b(); a();\nconsole.log(count);", "a": ["12"], "e": "Both functions update the same global count."}, {"id": "P062", "tag": "scope", "c": "function outer(){\n  const items = [\"a\", \"b\"];\n  return items.map((it, i) => () => it + i);\n}\nconsole.log(outer()[1]());", "a": ["b1"], "e": "Each returned function keeps its own item and index from the map call."}, {"id": "P063", "tag": "scope", "c": "const x = 1;\nfunction f(){\n  console.log(x);\n  const x = 2;\n}\ntry { f(); } catch (e) { console.log(e.name); }", "a": ["ReferenceError"], "e": "The x inside f is in its dead zone when the first log runs, so ReferenceError is thrown."}, {"id": "P064", "tag": "scope", "c": "function delayedValue(){\n  let value = \"start\";\n  const t = () => value;\n  value = \"end\";\n  return t;\n}\nconsole.log(delayedValue()());", "a": ["end"], "e": "The closure reads value when called, after it was changed to end."}, {"id": "P065", "tag": "scope", "c": "function f(a){\n  var a;\n  return a;\n}\nconsole.log(f(9));", "a": ["9"], "e": "Re-declaring a parameter with var does not reset it, so the argument is kept."}, {"id": "P066", "tag": "scope", "c": "function f(a){\n  var a = a || \"default\";\n  return a;\n}\nconsole.log(f(), f(\"given\"));", "a": ["default given"], "e": "The var a re-declares the parameter, so a missing argument falls back to the default."}, {"id": "P067", "tag": "scope", "c": "let count = 1;\nfunction outer(){\n  count = count * 10;\n  return () => count;\n}\nconsole.log(outer()(), count);", "a": ["10 10"], "e": "outer changes the global count before returning the closure, so both lines show 10."}, {"id": "P068", "tag": "scope", "c": "const outer = () => {\n  const inner = () => inner.name;\n  return inner;\n};\nconsole.log(outer()());", "a": ["inner"], "e": "A named arrow function assigned to a constant gets its variable name."}, {"id": "P069", "tag": "scope", "c": "function makeTimer(){\n  let seconds = 0;\n  return () => seconds += 5;\n}\nconst t = makeTimer();\nt(); t();\nconsole.log(t());", "a": ["15"], "e": "Each call adds 5 to the same seconds and returns the new total."}, {"id": "P070", "tag": "scope", "c": "function f(){\n  if (true) {\n    function g(){ return \"inner g\"; }\n  }\n  return g();\n}\nconsole.log(f());", "a": ["inner g"], "e": "In sloppy mode the block function is copied into f's scope, so g can be called after the block."}, {"id": "P071", "tag": "scope", "c": "const data = [1, 2, 3];\nconst doubled = data.map(function (n) { return n * this.k; }, { k: 10 });\nconsole.log(doubled.join(\",\"));", "a": ["10,20,30"], "e": "The second argument to map sets this for a regular function, so each item is multiplied by 10."}, {"id": "P072", "tag": "scope", "c": "let v = 1;\nconst f = () => {\n  v++;\n  return v;\n};\nconst g = () => v * 100;\nf();\nconsole.log(g());", "a": ["200"], "e": "f changes the shared v to 2 before g reads it."}, {"id": "P073", "tag": "scope", "c": "function outer(){\n  let n = 0;\n  function up(){ n++; }\n  function show(){ return n; }\n  up(); up(); up();\n  return show();\n}\nconsole.log(outer());", "a": ["3"], "e": "up and show share the n in outer, so after three calls show returns 3."}, {"id": "P074", "tag": "scope", "c": "const handlers = [];\nfor (let i = 0; i < 2; i++) {\n  handlers.push(() => i);\n  i++;\n}\nconsole.log(handlers[0]());", "a": ["1"], "e": "Each pass gets its own i, and the i++ inside the body changes that copy, so the closure sees 1."}, {"id": "P075", "tag": "scope", "c": "function run(){\n  var out = [];\n  (function(){ out.push(\"iife\"); })();\n  out.push(\"body\");\n  return out.join(\" \");\n}\nconsole.log(run());", "a": ["iife body"], "e": "An IIFE runs right away and shares the array with run."}, {"id": "P076", "tag": "scope", "c": "var r = \"global\";\nconst o = { r: \"obj\", f() { return (() => this.r)(); } };\nconsole.log(o.f());", "a": ["obj"], "e": "The inner arrow function takes this from f, which is o, so it returns obj."}, {"id": "P077", "tag": "scope", "c": "function f(){\n  return typeof g === \"function\" ? g() : \"none\";\n  function g(){ return \"found\"; }\n}\nconsole.log(f());", "a": ["found"], "e": "g is hoisted, so the typeof check and the call both succeed."}, {"id": "P078", "tag": "scope", "c": "function ask(){\n  let answer = \"maybe\";\n  return { answer: () => answer, set: v => (answer = v) };\n}\nconst q = ask();\nq.set(\"yes\");\nconsole.log(q.answer());", "a": ["yes"], "e": "set changes the answer variable that the other method reads."}, {"id": "P079", "tag": "scope", "c": "const add = a => b => c => a + b * c;\nconsole.log(add(1)(2)(3));", "a": ["7"], "e": "Operator precedence makes multiplication happen first, so b times c is added to a."}, {"id": "P080", "tag": "scope", "c": "let x = 0;\nconst f = () => {\n  x = 5;\n  return () => x;\n};\nconsole.log(f()());", "a": ["5"], "e": "The closure returned by f reads the x that f just changed to 5."}, {"id": "P081", "tag": "scope", "c": "function outer(){\n  var x = \"outer\";\n  return function(){\n    var x = \"inner\";\n    return x;\n  };\n}\nconsole.log(outer()(), typeof x);", "a": ["inner undefined"], "e": "The inner var x shadows the outer one, and the global x does not exist, so typeof gives undefined."}, {"id": "P082", "tag": "scope", "c": "function f(){\n  let total = 0;\n  [1, 2, 3].forEach(n => { total += n; });\n  return total;\n}\nconsole.log(f());", "a": ["6"], "e": "forEach runs the arrow function for each item, and the arrow function updates total."}, {"id": "P083", "tag": "scope", "c": "const store = (() => {\n  let items = [];\n  return {\n    add(x) { items = [...items, x]; },\n    count() { return items.length; }\n  };\n})();\nstore.add(\"a\"); store.add(\"b\"); store.add(\"c\");\nconsole.log(store.count());", "a": ["3"], "e": "Each add replaces items with a bigger array, and count reads the length of the latest one."}, {"id": "P084", "tag": "scope", "c": "function f(){\n  const n = 3;\n  return function(){ return n * this.factor; };\n}\nconst bound = f().bind({ factor: 4 });\nconsole.log(bound());", "a": ["12"], "e": "bind fixes this to the given object, so the function multiplies n by 4."}, {"id": "P085", "tag": "scope", "c": "const c = [];\nfor (var i = 0; i < 3; i++) {\n  c.push(((n) => () => n)(i));\n}\nconsole.log(c[0](), c[2]());", "a": ["0 2"], "e": "Passing i into an immediately called function copies its value at that moment."}, {"id": "P086", "tag": "scope", "c": "let a = 1;\nfunction f(b = a){\n  let a = 2;\n  return b;\n}\nconsole.log(f());", "a": ["1"], "e": "The default value is evaluated in the parameter scope, where a is the outer 1."}, {"id": "P087", "tag": "scope", "c": "function outer(){\n  const x = 1;\n  return {\n    x: 2,\n    get(){ return [x, this.x]; }\n  };\n}\nconsole.log(outer().get().join(\" \"));", "a": ["1 2"], "e": "Plain x is the closed-over constant, while this.x is the property on the object."}, {"id": "P088", "tag": "scope", "c": "function make(){\n  return [\n    () => \"first\",\n    () => \"second\"\n  ];\n}\nconst [a, b] = make();\nconsole.log(a() + \" \" + b());", "a": ["first second"], "e": "Each array item is a closure, and destructuring pulls them out to call."}, {"id": "P089", "tag": "scope", "c": "const obj = {\n  value: 1,\n  add: function (n) {\n    const inner = () => this.value + n;\n    return inner();\n  }\n};\nconsole.log(obj.add(4));", "a": ["5"], "e": "The arrow function inside add uses this from add, which is obj."}, {"id": "P090", "tag": "scope", "c": "let step = \"a\";\nfunction go(){\n  const old = step;\n  step = \"b\";\n  return old;\n}\nconsole.log(go(), step);", "a": ["a b"], "e": "The function saves the old value before changing the outer step."}, {"id": "P091", "tag": "scope", "c": "function f(){\n  return g;\n  var g = \"value\";\n}\nconsole.log(f());", "a": ["undefined"], "e": "The var g is hoisted, but its assignment has not run when return happens, so the result is undefined."}, {"id": "P092", "tag": "scope", "c": "function f(){\n  const label = \"A\";\n  const g = () => label;\n  const label2 = \"B\";\n  return g() + label2;\n}\nconsole.log(f());", "a": ["AB"], "e": "g reads label when it is called, and label2 is also in scope, so the two values join."}, {"id": "P093", "tag": "scope", "c": "const sayer = {\n  word: \"hey\",\n  say() { return [1].map(() => this.word)[0]; }\n};\nconsole.log(sayer.say());", "a": ["hey"], "e": "The arrow inside map takes this from say, which was called on sayer."}, {"id": "P094", "tag": "scope", "c": "function f(x){\n  return () => x;\n}\nconst g = f(\"first\");\nconst h = f(\"second\");\nconsole.log(g(), h());", "a": ["first second"], "e": "Each call to f creates a separate closure over its own x."}, {"id": "P095", "tag": "scope", "c": "let res = [];\nfunction remember(v){ res.push(v); return remember; }\nremember(1)(2)(3);\nconsole.log(res.join(\"\"));", "a": ["123"], "e": "Each call returns the same function, so the calls can be chained and all values are saved."}, {"id": "P096", "tag": "scope", "c": "function f(){\n  var x = 10;\n  if (true) {\n    let x = 20;\n    console.log(x);\n  }\n  console.log(x);\n}\nf();", "a": ["20", "10"], "e": "The let x inside the if is separate from the var x of the function, so the two logs differ."}, {"id": "P097", "tag": "scope", "c": "const counters = {};\n[\"a\", \"a\", \"b\"].forEach(k => { counters[k] = (counters[k] || 0) + 1; });\nconsole.log(counters.a, counters.b);", "a": ["2 1"], "e": "The object is a shared closure target that counts each key as forEach runs."}, {"id": "P098", "tag": "scope", "c": "function outer(){\n  let msg = \"one\";\n  const get = () => msg;\n  msg = \"two\";\n  const get2 = () => msg;\n  return get() + get2();\n}\nconsole.log(outer());", "a": ["twotwo"], "e": "Both closures read msg when called, and both calls happen after msg became two."}, {"id": "P099", "tag": "scope", "c": "let x = 5;\nconst f = function () { return x; };\nx = 6;\nconsole.log(f());", "a": ["6"], "e": "Closures keep a link to the variable, not a copy of its value."}, {"id": "P100", "tag": "scope", "c": "function makeFn(){\n  return function inner(){\n    return typeof inner;\n  };\n}\nconst f = makeFn();\nconsole.log(f(), typeof inner);", "a": ["function undefined"], "e": "The name inner exists only inside its own function expression, so outside it is undefined."}, {"id": "P101", "tag": "scope", "c": "const e = [1, 2, 3].reduce((acc, n) => {\n  const add = () => acc + n;\n  return add();\n}, 0);\nconsole.log(e);", "a": ["6"], "e": "Each reduce step creates a closure that reads its own acc and n, then returns the sum."}, {"id": "P102", "tag": "scope", "c": "function f(){\n  let a = 1;\n  const g = () => { a += 1; return a; };\n  return [g(), g(), a];\n}\nconsole.log(f().join(\" \"));", "a": ["2 3 3"], "e": "The array holds the two return values and the final a, which is 3."}, {"id": "P103", "tag": "scope", "c": "function f(){\n  const obj = { name: \"inside\" };\n  return (function(){ return this && this.name; })();\n}\nconsole.log(f());", "a": ["undefined"], "e": "A plain function call in sloppy mode uses the global object as this, which has no name here."}, {"id": "P104", "tag": "scope", "c": "const x = \"outer\";\nfunction f(){\n  console.log(x);\n  if (false) { var x = \"never\"; }\n}\nf();", "a": ["undefined"], "e": "The var x in the unused if is still hoisted, so the outer x is hidden and the log shows undefined."}, {"id": "P105", "tag": "scope", "c": "var a = [];\nfor (var i = 0; i < 2; i++) {\n  (function(j){ a.push(() => j); })(i);\n}\nconsole.log(a[0]() + a[1]());", "a": ["1"], "e": "The IIFE copies i into j for each pass, so the closures return 0 and 1."}, {"id": "P106", "tag": "scope", "c": "function run(cb){ return cb(); }\nconst val = \"outer\";\nconsole.log(run(() => val), run(function(){ return typeof this; }));", "a": ["outer object"], "e": "The arrow sees the outer val, and the regular function called without a receiver sees this as the global object in sloppy mode."}, {"id": "P107", "tag": "scope", "c": "function f(){\n  let x = 1;\n  function g(){ return x; }\n  x = 2;\n  return g;\n}\nconsole.log(f()());", "a": ["2"], "e": "g reads x when called, which is after x changed to 2."}, {"id": "P108", "tag": "scope", "c": "const m = new Map();\nfunction remember(key){\n  return () => m.get(key);\n}\nm.set(\"k\", \"stored\");\nconsole.log(remember(\"k\")());", "a": ["stored"], "e": "The closure looks up key in the Map when called, and the value was stored before the call."}, {"id": "P109", "tag": "scope", "c": "let n = 3;\nfunction f(){\n  var n = n + 1;\n  return n;\n}\nconsole.log(f());", "a": ["NaN"], "e": "The inner var n is hoisted as undefined, so undefined plus 1 is NaN."}, {"id": "P110", "tag": "scope", "c": "function outer(){\n  const a = \"A\";\n  return function(){\n    const b = \"B\";\n    return function(){ return a + b; };\n  };\n}\nconsole.log(outer()()());", "a": ["AB"], "e": "A three-level closure reads a from the outermost function and b from the middle one."}, {"id": "P111", "tag": "scope", "c": "const f = () => {\n  return this;\n};\nconsole.log(f() === undefined);", "a": ["false"], "e": "A module-level arrow function takes this from the top-level scope, which is not undefined in a script."}, {"id": "P112", "tag": "scope", "c": "function run(){\n  const fns = [];\n  for (let i = 0; i < 2; i++) {\n    for (let j = 0; j < 2; j++) {\n      fns.push(() => i * 10 + j);\n    }\n  }\n  return fns.map(f => f()).join(\" \");\n}\nconsole.log(run());", "a": ["0 1 10 11"], "e": "Each nested loop keeps its own i and j, so the four closures return 0, 1, 10 and 11."}, {"id": "P113", "tag": "scope", "c": "function f(){\n  let x = \"a\";\n  const g = () => x;\n  let x2 = \"b\";\n  return g() + x2;\n}\nconsole.log(f());", "a": ["ab"], "e": "The closure and the body both see the same block, so the two strings join into ab."}, {"id": "P114", "tag": "scope", "c": "function setup(){\n  const state = { ready: false };\n  return { mark: () => { state.ready = true; }, check: () => state.ready };\n}\nconst s = setup();\ns.mark();\nconsole.log(s.check());", "a": ["true"], "e": "Both methods share the state object, so the change made by mark is visible to check."}, {"id": "P115", "tag": "scope", "c": "let outer = \"a\";\nfunction f(){\n  const fn = () => outer;\n  outer = \"b\";\n  return fn();\n}\nconsole.log(f());", "a": ["b"], "e": "fn reads outer when called, after the outer variable changed to b."}, {"id": "P116", "tag": "scope", "c": "function gen(){\n  let i = 0;\n  return () => { i += 1; return i * i; };\n}\nconst sq = gen();\nsq(); sq();\nconsole.log(sq());", "a": ["9"], "e": "The counter goes 1, 2, 3 and the function returns each count squared, so the third call gives 9."}, {"id": "P117", "tag": "scope", "c": "var f = () => typeof this;\nconst o = { f };\nconsole.log(o.f(), typeof globalThis);", "a": ["object object"], "e": "The arrow function keeps the top-level this, not o, so the result is the same as in an ordinary script."}, {"id": "P118", "tag": "scope", "c": "function make(){\n  let x = 0;\n  return {\n    inc(){ return ++x; },\n    reset(){ x = 0; return x; }\n  };\n}\nconst c = make();\nc.inc(); c.inc();\nconsole.log(c.reset(), c.inc());", "a": ["0 1"], "e": "reset sets the shared x back to 0, and the next increment gives 1."}, {"id": "P119", "tag": "scope", "c": "function f(){\n  return [typeof a, typeof b];\n  var a = 1;\n  let b = 2;\n}\ntry { console.log(f().join(\" \")); } catch (e) { console.log(e.name); }", "a": ["ReferenceError"], "e": "The var a is hoisted as undefined, but the let b is still in its dead zone when the return runs, so the function throws ReferenceError."}, {"id": "P120", "tag": "scope", "c": "const x = 1;\n{\n  const x = x + 1;\n  console.log(x);\n}", "a": ["ReferenceError"], "e": "Inside the block, the new x is in its dead zone while its own initializer runs, so reading it throws."}, {"id": "P121", "tag": "async", "c": "console.log(\"A\");\nsetTimeout(() => console.log(\"B\"), 0);\nPromise.resolve().then(() => console.log(\"C\"));\nconsole.log(\"D\");", "a": ["A", "D", "C", "B"], "e": "Synchronous code runs first, promise callbacks run next as microtasks, and the timer callback runs last."}, {"id": "P122", "tag": "async", "c": "setTimeout(() => console.log(\"slow\"), 20);\nsetTimeout(() => console.log(\"fast\"), 5);\nconsole.log(\"start\");", "a": ["start", "fast", "slow"], "e": "Timers run in order of their delay, so the 5 ms timer fires before the 20 ms one."}, {"id": "P123", "tag": "async", "c": "Promise.resolve(1)\n  .then(x => x + 1)\n  .then(x => { console.log(\"got\", x); return x * 3; })\n  .then(x => console.log(\"final\", x));", "a": ["got 2", "final 6"], "e": "Each then receives the value the previous one returned, so 1 becomes 2, then the second log shows 6."}, {"id": "P124", "tag": "async", "c": "async function f(){\n  console.log(\"f1\");\n  await null;\n  console.log(\"f2\");\n}\nf();\nconsole.log(\"after\");", "a": ["f1", "after", "f2"], "e": "await hands control back to the caller, so after prints before f2 resumes."}, {"id": "P125", "tag": "async", "c": "const p = new Promise(resolve => {\n  console.log(\"executor\");\n  resolve(\"done\");\n});\nconsole.log(\"sync\");\np.then(v => console.log(v));", "a": ["executor", "sync", "done"], "e": "The executor function runs immediately, while the then callback waits as a microtask."}, {"id": "P126", "tag": "async", "c": "Promise.resolve().then(() => console.log(\"one\"));\nPromise.resolve().then(() => console.log(\"two\"));\nPromise.resolve().then(() => console.log(\"three\"));", "a": ["one", "two", "three"], "e": "Microtasks run in the order they were queued."}, {"id": "P127", "tag": "async", "c": "setTimeout(() => {\n  console.log(\"outer\");\n  Promise.resolve().then(() => console.log(\"micro inside timer\"));\n  setTimeout(() => console.log(\"timer inside timer\"), 0);\n}, 0);\nsetTimeout(() => console.log(\"second outer\"), 0);", "a": ["outer", "micro inside timer", "second outer", "timer inside timer"], "e": "A microtask queued inside a timer runs before the next timer callback starts."}, {"id": "P128", "tag": "async", "c": "async function get(){ return 5; }\nget().then(v => console.log(\"value\", v));\nconsole.log(\"sync\");", "a": ["sync", "value 5"], "e": "An async function always returns a promise, so the then callback runs after the current code finishes."}, {"id": "P129", "tag": "async", "c": "async function f(){\n  try {\n    await Promise.reject(new Error(\"bad\"));\n  } catch (e) {\n    console.log(\"caught\", e.message);\n  }\n}\nf();", "a": ["caught bad"], "e": "A rejected promise awaited inside try throws at the await, so the catch block handles it."}, {"id": "P130", "tag": "async", "c": "Promise.reject(\"x\")\n  .catch(v => \"recovered \" + v)\n  .then(v => console.log(v));", "a": ["recovered x"], "e": "catch turns the rejection into a resolved value, so the next then receives it."}, {"id": "P131", "tag": "async", "c": "Promise.resolve(\"keep\")\n  .finally(() => console.log(\"cleanup\"))\n  .then(v => console.log(v));", "a": ["cleanup", "keep"], "e": "finally runs its callback and passes the original value along to the next then."}, {"id": "P132", "tag": "async", "c": "const wait = (ms, v) => new Promise(r => setTimeout(() => r(v), ms));\nPromise.all([wait(20, \"a\"), wait(5, \"b\")]).then(vals => console.log(vals.join(\"+\")));", "a": ["a+b"], "e": "Promise.all waits for every promise and keeps the results in the original order."}, {"id": "P133", "tag": "async", "c": "const wait = (ms, v) => new Promise(r => setTimeout(() => r(v), ms));\nPromise.race([wait(20, \"slow\"), wait(5, \"quick\")]).then(v => console.log(v));", "a": ["quick"], "e": "Promise.race settles with the first promise to finish, which is the quicker timer."}, {"id": "P134", "tag": "async", "c": "Promise.resolve().then(() => {\n  console.log(\"a\");\n  Promise.resolve().then(() => console.log(\"b\"));\n});\nPromise.resolve().then(() => console.log(\"c\"));", "a": ["a", "c", "b"], "e": "A microtask queued during another microtask goes to the back of the queue, after c."}, {"id": "P135", "tag": "async", "c": "async function one(){ return \"x\"; }\nasync function two(){\n  const v = await one();\n  console.log(\"two got\", v);\n}\ntwo();\nconsole.log(\"end\");", "a": ["end", "two got x"], "e": "await on the promise from one waits until it resolves, and end is logged first."}, {"id": "P136", "tag": "async", "c": "function task(name){\n  return new Promise(res => {\n    setTimeout(() => { console.log(name); res(name); }, name.length);\n  });\n}\ntask(\"ccc\").then(() => task(\"b\"));", "a": ["ccc", "b"], "e": "The first timer waits 3 ms and the chained one waits 1 ms after it is created, so the logs come in that order."}, {"id": "P137", "tag": "async", "c": "const p = Promise.resolve(1);\np.then(v => console.log(\"first\", v));\np.then(v => console.log(\"second\", v));", "a": ["first 1", "second 1"], "e": "Several then callbacks on the same promise all run, in the order they were added."}, {"id": "P138", "tag": "async", "c": "setTimeout(() => console.log(\"t\"), 0);\nqueueMicrotask(() => console.log(\"m\"));\nconsole.log(\"s\");", "a": ["s", "m", "t"], "e": "queueMicrotask runs before any timer, even one with a zero delay."}, {"id": "P139", "tag": "async", "c": "async function f(){\n  console.log(1);\n  await undefined;\n  console.log(2);\n  await undefined;\n  console.log(3);\n}\nf();\nconsole.log(4);", "a": ["1", "4", "2", "3"], "e": "Each await pauses the function, so the logs are 1, then 4, then 2 and 3 as the function resumes."}, {"id": "P140", "tag": "async", "c": "new Promise((_, reject) => reject(new Error(\"e1\")))\n  .then(() => console.log(\"skipped\"))\n  .catch(err => console.log(\"handled\", err.message));", "a": ["handled e1"], "e": "A rejection skips then callbacks until a catch handles it."}, {"id": "P141", "tag": "async", "c": "Promise.resolve(10)\n  .then(v => { throw new Error(\"stop\"); })\n  .then(() => console.log(\"no\"))\n  .catch(e => console.log(e.message))\n  .then(() => console.log(\"after catch\"));", "a": ["stop", "after catch"], "e": "A throw in then becomes a rejection, and the chain continues with the next then after the catch."}, {"id": "P142", "tag": "async", "c": "const seq = [];\nconst p = new Promise(r => { seq.push(\"exec\"); r(); });\nseq.push(\"sync\");\np.then(() => { seq.push(\"then\"); console.log(seq.join(\" \")); });", "a": ["exec sync then"], "e": "The executor runs right away, so exec and sync are pushed before the then callback adds its entry."}, {"id": "P143", "tag": "async", "c": "async function f(){ throw new Error(\"oops\"); }\nf().catch(e => console.log(\"caught\", e.message));", "a": ["caught oops"], "e": "Throwing inside an async function turns into a rejected promise, which catch can handle."}, {"id": "P144", "tag": "async", "c": "function* gen(){\n  yield 1;\n  yield 2;\n}\nfor (const v of gen()) console.log(v);", "a": ["1", "2"], "e": "A for...of loop pulls values from the generator one yield at a time."}, {"id": "P145", "tag": "async", "c": "const it = [10, 20][Symbol.iterator]();\nconsole.log(it.next().value, it.next().value, it.next().done);", "a": ["10 20 true"], "e": "An array iterator gives each item in turn, then reports done once it runs out."}, {"id": "P146", "tag": "async", "c": "let log = \"\";\nsetTimeout(() => { log += \"T\"; }, 0);\nPromise.resolve().then(() => { log += \"P\"; });\nsetTimeout(() => console.log(log), 1);", "a": ["PT"], "e": "The promise callback adds P before the timers run, so both timers see P in the string before the final log."}, {"id": "P147", "tag": "async", "c": "async function a(){ console.log(\"a1\"); await b(); console.log(\"a2\"); }\nasync function b(){ console.log(\"b\"); }\na();\nconsole.log(\"main\");", "a": ["a1", "b", "main", "a2"], "e": "a calls b synchronously, which logs b, then a pauses until b's promise resolves."}, {"id": "P148", "tag": "async", "c": "Promise.resolve()\n  .then(() => Promise.resolve(\"inner\"))\n  .then(v => console.log(v));\nPromise.resolve().then(() => console.log(\"other\"));", "a": ["other", "inner"], "e": "Returning a promise from then takes extra microtask ticks, so other prints before inner."}, {"id": "P149", "tag": "async", "c": "const delay = ms => new Promise(r => setTimeout(r, ms));\n(async () => {\n  await delay(5);\n  console.log(\"waited\");\n})();\nconsole.log(\"started\");", "a": ["started", "waited"], "e": "The async arrow starts right away, and the log after the delay comes later."}, {"id": "P150", "tag": "async", "c": "let x = 0;\nconst p = Promise.resolve().then(() => x = 1);\nconsole.log(x);\np.then(() => console.log(x));", "a": ["0", "1"], "e": "The synchronous log sees x as 0, and the later callback sees 1 after the microtask ran."}, {"id": "P151", "tag": "async", "c": "async function f(){\n  const results = [];\n  for (const n of [1, 2]) {\n    results.push(await Promise.resolve(n * 2));\n  }\n  return results.join(\",\");\n}\nf().then(console.log);", "a": ["2,4"], "e": "A loop with await runs its steps one after another, so the results are 2 and 4."}, {"id": "P152", "tag": "async", "c": "Promise.allSettled([Promise.resolve(1), Promise.reject(\"no\")])\n  .then(r => console.log(r.map(x => x.status).join(\" \")));", "a": ["fulfilled rejected"], "e": "allSettled waits for every promise, whether it succeeds or fails, and reports each status."}, {"id": "P153", "tag": "async", "c": "Promise.any([Promise.reject(\"a\"), Promise.resolve(\"b\")])\n  .then(v => console.log(\"any:\", v));", "a": ["any: b"], "e": "Promise.any resolves with the first fulfilled promise and ignores rejections unless all fail."}, {"id": "P154", "tag": "async", "c": "const order = [];\nsetTimeout(() => order.push(\"timeout\"), 0);\n(async () => { order.push(\"async body\"); await null; order.push(\"after await\"); })();\norder.push(\"sync end\");\nsetTimeout(() => console.log(order.join(\", \")), 10);", "a": ["async body, sync end, after await, timeout"], "e": "The async body runs synchronously up to the await, and the rest is queued as a microtask before the timer."}, {"id": "P155", "tag": "async", "c": "async function one(){ return 1; }\nasync function two(){ return one(); }\ntwo().then(v => console.log(\"v\", v));\nPromise.resolve().then(() => console.log(\"tick1\")).then(() => console.log(\"tick2\")).then(() => console.log(\"tick3\"));", "a": ["tick1", "tick2", "v 1", "tick3"], "e": "Returning a promise from an async function adds extra ticks, so tick2 and tick3 can appear before v."}, {"id": "P156", "tag": "async", "c": "function fetchLike(){\n  return new Promise(res => setTimeout(() => res({ ok: true }), 0));\n}\nfetchLike().then(r => console.log(r.ok));", "a": ["true"], "e": "The resolved object is passed to the then callback, and its ok field is true."}, {"id": "P157", "tag": "async", "c": "const p = new Promise((res, rej) => {\n  res(\"first\");\n  rej(\"second\");\n});\np.then(v => console.log(v)).catch(e => console.log(\"err\", e));", "a": ["first"], "e": "A promise settles only once, so the later rejection is ignored and first is printed."}, {"id": "P158", "tag": "async", "c": "const log = [];\nconst p1 = new Promise(r => setTimeout(() => { log.push(\"p1\"); r(); }, 10));\nconst p2 = new Promise(r => setTimeout(() => { log.push(\"p2\"); r(); }, 5));\nPromise.all([p1, p2]).then(() => console.log(log.join(\" \")));", "a": ["p2 p1"], "e": "The timers finish in delay order, so p2 is logged before p1, even though p1 was listed first."}, {"id": "P159", "tag": "async", "c": "async function f(){\n  await new Promise(r => setTimeout(r, 0));\n  return \"later\";\n}\nf().then(console.log);\nconsole.log(\"now\");", "a": ["now", "later"], "e": "The async function waits on its timer, so now prints first and later comes after."}, {"id": "P160", "tag": "async", "c": "Promise.resolve(1)\n  .then(v => v + 1)\n  .then(v => { if (v > 1) throw \"big\"; return v; })\n  .then(() => console.log(\"unreachable\"), e => console.log(\"rejected with\", e));", "a": ["rejected with big"], "e": "The throw stops the success path, and the second argument of then handles the rejection."}, {"id": "P161", "tag": "async", "c": "const obj = {\n  value: \"obj\",\n  later(){ return new Promise(r => setTimeout(() => r(this.value), 0)); }\n};\nobj.later().then(v => console.log(v));", "a": ["obj"], "e": "A method's this is captured when it is called on obj, so the timer callback can still read value."}, {"id": "P162", "tag": "async", "c": "let counter = 0;\nconst tick = () => new Promise(r => { counter++; r(); });\ntick(); tick();\nconsole.log(counter);", "a": ["2"], "e": "The Promise executor runs synchronously, so counter is already 2 when logged."}, {"id": "P163", "tag": "async", "c": "async function f(){\n  return await 7;\n}\nf().then(v => console.log(v * 6));", "a": ["42"], "e": "await unwraps the plain value, and the then callback receives 7 and multiplies it by 6."}, {"id": "P164", "tag": "async", "c": "setTimeout(() => console.log(\"A\"), 0);\nsetTimeout(() => {\n  console.log(\"B\");\n  setTimeout(() => console.log(\"D\"), 0);\n}, 0);\nsetTimeout(() => console.log(\"C\"), 0);", "a": ["A", "B", "C", "D"], "e": "Timers queued during a timer run after the timers already in the queue, so D comes last."}, {"id": "P165", "tag": "async", "c": "const p = Promise.resolve(\"x\");\nconst q = p.then(v => v + \"y\");\nconst r = q.then(v => v + \"z\");\nr.then(v => console.log(v));", "a": ["xyz"], "e": "Each then returns a new promise, so the value grows through the chain to xyz."}, {"id": "P166", "tag": "async", "c": "async function a(){ await null; console.log(\"a\"); }\nasync function b(){ await null; console.log(\"b\"); }\na(); b();", "a": ["a", "b"], "e": "Both functions wait for the same kind of microtask, so they resume in the order they started."}, {"id": "P167", "tag": "async", "c": "Promise.resolve().then(() => { throw new TypeError(\"bad type\"); })\n  .catch(e => console.log(e.name));", "a": ["TypeError"], "e": "A thrown error keeps its type, so catch receives a TypeError and logs its name."}, {"id": "P168", "tag": "async", "c": "function wrap(){\n  return Promise.reject(new Error(\"inner\"));\n}\nwrap().catch(e => console.log(e instanceof Error));", "a": ["true"], "e": "The rejection value is the Error object itself, so instanceof is true."}, {"id": "P169", "tag": "async", "c": "const values = [];\n[3, 1, 2].forEach(n => {\n  setTimeout(() => values.push(n), n * 5);\n});\nsetTimeout(() => console.log(values.join(\"\")), 30);", "a": ["123"], "e": "Timers fire by their delay, so the values come out in order of n: 1, 2, 3."}, {"id": "P170", "tag": "async", "c": "async function f(){\n  const a = await 1;\n  const b = await (a + 1);\n  return a + b;\n}\nf().then(v => console.log(\"sum\", v));", "a": ["sum 3"], "e": "Each await resolves the next step, so a is 1, b is 2, and the sum is 3."}, {"id": "P171", "tag": "async", "c": "Promise.resolve(\"a\")\n  .then(v => v.toUpperCase())\n  .then(v => v + \"!\")\n  .then(console.log);", "a": ["A!"], "e": "Each step transforms the value and passes it on, giving A! at the end."}, {"id": "P172", "tag": "async", "c": "const timeoutPromise = new Promise((_, rej) => setTimeout(() => rej(\"timeout\"), 5));\nconst work = new Promise(res => setTimeout(() => res(\"work done\"), 50));\nPromise.race([work, timeoutPromise]).catch(e => console.log(e));", "a": ["timeout"], "e": "The 5 ms timeout rejects before the 50 ms work finishes, so race rejects with timeout."}, {"id": "P173", "tag": "async", "c": "let i = 0;\nconst id = setInterval(() => {\n  i++;\n  if (i === 3) { clearInterval(id); console.log(\"stopped at\", i); }\n}, 1);", "a": ["stopped at 3"], "e": "setInterval repeats until clearInterval stops it, here after the third tick."}, {"id": "P174", "tag": "async", "c": "(async () => {\n  console.log(\"1\");\n  await new Promise(r => setTimeout(r, 0));\n  console.log(\"2\");\n})();\nsetTimeout(() => console.log(\"3\"), 0);", "a": ["1", "2", "3"], "e": "The async function waits for a timer, which was queued before the second timer, so 2 prints before 3."}, {"id": "P175", "tag": "async", "c": "const r = [];\nPromise.resolve().then(() => r.push(\"p\"));\nqueueMicrotask(() => r.push(\"q\"));\nPromise.resolve().then(() => r.push(\"p2\"));\nsetTimeout(() => console.log(r.join(\" \")), 0);", "a": ["p q p2"], "e": "Microtasks run in queue order, and the timer sees all three entries."}, {"id": "P176", "tag": "async", "c": "async function f(){ return \"ok\"; }\nconst p = f();\nconsole.log(p instanceof Promise);", "a": ["true"], "e": "Async functions always return a Promise object, so instanceof is true."}, {"id": "P177", "tag": "async", "c": "const p = Promise.resolve();\n(async () => {\n  await p;\n  console.log(\"resumed\");\n})();\nconsole.log(\"queued\");", "a": ["queued", "resumed"], "e": "await on a settled promise still waits for the microtask queue, so queued prints first."}, {"id": "P178", "tag": "async", "c": "let state = \"idle\";\nconst run = () => new Promise(res => {\n  state = \"running\";\n  setTimeout(() => { state = \"done\"; res(state); }, 0);\n});\nrun().then(v => console.log(v));\nconsole.log(state);", "a": ["running", "done"], "e": "run sets state to running synchronously, so the log right after the call shows running."}, {"id": "P179", "tag": "async", "c": "async function countdown(n){\n  while (n > 0) {\n    await null;\n    n--;\n  }\n  return \"liftoff \" + n;\n}\ncountdown(3).then(console.log);", "a": ["liftoff 0"], "e": "The loop awaits three times, then returns the final value 0 in the message."}, {"id": "P180", "tag": "async", "c": "Promise.reject(new Error(\"first\"))\n  .finally(() => console.log(\"finally runs\"))\n  .catch(e => console.log(\"caught\", e.message));", "a": ["finally runs", "caught first"], "e": "finally still runs on a rejected promise, and the error keeps flowing to catch."}, {"id": "P181", "tag": "async", "c": "const log = [];\nconst job = name => Promise.resolve(name).then(n => log.push(n));\nPromise.all([\"a\", \"b\"].map(job)).then(() => console.log(log.join(\"\")));", "a": ["ab"], "e": "Promise.all waits for both pushes, so the log has both names in order."}, {"id": "P182", "tag": "async", "c": "setTimeout(() => console.log(\"timer 1\"), 0);\nnew Promise(r => { console.log(\"executor\"); r(); }).then(() => console.log(\"promise\"));\nconsole.log(\"end\");", "a": ["executor", "end", "promise", "timer 1"], "e": "The executor logs during the synchronous part, then the promise callback runs before the timer."}, {"id": "P183", "tag": "async", "c": "async function f(){\n  await null;\n  throw new Error(\"late\");\n}\nf().catch(e => console.log(\"got\", e.message));", "a": ["got late"], "e": "An error after an await still becomes a rejection, which the catch handles."}, {"id": "P184", "tag": "async", "c": "let n = 0;\nconst p = new Promise(r => r(++n));\nconsole.log(n);\np.then(v => console.log(v + n));", "a": ["1", "2"], "e": "The executor runs at once, so n is 1 when logged, and the then callback adds n again, giving 2."}, {"id": "P185", "tag": "async", "c": "function outer(){\n  return Promise.resolve(\"o\").then(v => {\n    return Promise.resolve(v + \"i\").then(w => w + \"!\");\n  });\n}\nouter().then(console.log);", "a": ["oi!"], "e": "Nested promises are flattened, so the final value is oi!."}, {"id": "P186", "tag": "async", "c": "const results = [];\nconst p = Promise.resolve();\np.then(() => results.push(1));\np.then(() => results.push(2));\np.then(() => console.log(results.join(\",\")));", "a": ["1,2"], "e": "Three callbacks on the same resolved promise run in order, so the last one sees 1 and 2."}, {"id": "P187", "tag": "async", "c": "(async function(){\n  const vals = await Promise.all([1, Promise.resolve(2), new Promise(r => setTimeout(() => r(3), 1))]);\n  console.log(vals.join(\" \"));\n})();", "a": ["1 2 3"], "e": "Promise.all accepts plain values and promises together, and returns them in order."}, {"id": "P188", "tag": "async", "c": "setTimeout(() => console.log(\"A\"));\nsetTimeout(() => console.log(\"B\"), 0);\nconsole.log(\"C\");", "a": ["C", "A", "B"], "e": "A timer with no delay argument behaves like a delay of zero, so A and B keep their order."}, {"id": "P189", "tag": "async", "c": "async function test(){\n  const x = await new Promise(r => r(\"first\"));\n  const y = await new Promise(r => r(\"second\"));\n  return x + \" \" + y;\n}\ntest().then(console.log);", "a": ["first second"], "e": "The two awaits run one after the other, so the result is first then second."}, {"id": "P190", "tag": "async", "c": "const cbs = [];\nconst p = new Promise(r => cbs.push(r));\np.then(v => console.log(\"resolved with\", v));\ncbs[0](\"hello\");", "a": ["resolved with hello"], "e": "Resolving the stored resolve function later triggers the then callback."}, {"id": "P191", "tag": "async", "c": "function later(v){ return new Promise(r => setTimeout(() => r(v), 1)); }\nasync function run(){\n  const a = await later(1);\n  const b = await later(a + 1);\n  return a + b;\n}\nrun().then(console.log);", "a": ["3"], "e": "The two timers run in sequence, so b is 2 and the total is 3."}, {"id": "P192", "tag": "async", "c": "Promise.resolve(1).then(v => console.log(\"p\", v));\n(async () => console.log(\"async body\"))();\nconsole.log(\"sync\");", "a": ["async body", "sync", "p 1"], "e": "The async arrow body runs immediately, so its log comes before the promise callback."}, {"id": "P193", "tag": "async", "c": "const err = new Promise((_, rej) => rej(new RangeError(\"range\")));\nerr.catch(e => console.log(e.name, e.message));", "a": ["RangeError range"], "e": "catch receives the RangeError object, so both name and message are logged."}, {"id": "P194", "tag": "async", "c": "async function f(){\n  const p = Promise.resolve(\"r\");\n  console.log(await p);\n  console.log(await p);\n}\nf();", "a": ["r", "r"], "e": "Awaiting the same resolved promise twice gives the same value both times."}, {"id": "P195", "tag": "async", "c": "let stage = [];\nconst a = new Promise(r => setTimeout(() => { stage.push(\"a\"); r(); }, 3));\nconst b = a.then(() => stage.push(\"b\"));\nb.then(() => console.log(stage.join(\"\")));", "a": ["ab"], "e": "b runs after a resolves, so the stage array gets a first and then b."}, {"id": "P196", "tag": "async", "c": "async function f(){\n  return Promise.resolve(\"deep\");\n}\nasync function g(){\n  return f();\n}\ng().then(console.log);", "a": ["deep"], "e": "Nested async returns still resolve to the final value, deep."}, {"id": "P197", "tag": "async", "c": "setTimeout(() => console.log(\"late\"), 2);\nsetTimeout(() => console.log(\"early\"), 1);\nPromise.resolve().then(() => console.log(\"micro\"));", "a": ["micro", "early", "late"], "e": "The microtask runs before any timer, then the timers fire in order of delay."}, {"id": "P198", "tag": "async", "c": "const results = [];\nconst tasks = [3, 1, 2].map(n => new Promise(r => setTimeout(() => { results.push(n); r(); }, n)));\nPromise.all(tasks).then(() => console.log(results.join(\"\")));", "a": ["123"], "e": "Promise.all waits for every timer, but results are pushed in timer order: 1, 2, 3."}, {"id": "P199", "tag": "async", "c": "async function f(){\n  try {\n    return await Promise.reject(\"x\");\n  } catch (e) {\n    return \"handled \" + e;\n  } finally {\n    console.log(\"finally\");\n  }\n}\nf().then(console.log);", "a": ["finally", "handled x"], "e": "The rejection is caught, finally runs, and then the returned string is passed on."}, {"id": "P200", "tag": "async", "c": "const log = [];\nconst a = Promise.resolve().then(() => log.push(\"a\"));\nconst b = Promise.resolve().then(() => log.push(\"b\"));\nPromise.all([a, b]).then(() => console.log(log.join(\"\")));", "a": ["ab"], "e": "The two microtasks run in order, and Promise.all logs after both are done."}, {"id": "P201", "tag": "async", "c": "(function(){\n  setTimeout(() => console.log(\"timeout\"), 0);\n  Promise.resolve().then(() => console.log(\"promise\"));\n  console.log(\"sync\");\n})();", "a": ["sync", "promise", "timeout"], "e": "The IIFE logs sync first, then the promise, and the timeout last."}, {"id": "P202", "tag": "async", "c": "let value = \"old\";\nconst p = new Promise(r => setTimeout(() => r(value), 0));\nvalue = \"new\";\np.then(v => console.log(v));", "a": ["new"], "e": "The timer's resolve is called with value when it runs, so the new value is the one that resolves."}, {"id": "P203", "tag": "async", "c": "async function f(){\n  const [a, b] = await Promise.all([\n    (async () => 1)(),\n    (async () => 2)()\n  ]);\n  return a * 10 + b;\n}\nf().then(console.log);", "a": ["12"], "e": "Both async arrows resolve, and the destructured values give 1 and 2, so the result is 12."}, {"id": "P204", "tag": "async", "c": "const p = Promise.reject(new Error(\"unused\"));\np.catch(() => {});\np.then(() => console.log(\"no\")).catch(() => console.log(\"still handled\"));", "a": ["still handled"], "e": "The original rejection is handled by the catch, and the next chain also ends with a handled rejection."}, {"id": "P205", "tag": "async", "c": "let x = \"start\";\nPromise.resolve().then(() => x = \"micro\");\nsetTimeout(() => { x += \"-timer\"; console.log(x); }, 0);\nx += \"-sync\";\nconsole.log(x);", "a": ["start-sync", "micro-timer"], "e": "The sync log sees start with sync added, then the microtask changes x, and the timer appends its text."}, {"id": "P206", "tag": "async", "c": "const sleep = ms => new Promise(r => setTimeout(r, ms));\nasync function main(){\n  console.log(\"one\");\n  await sleep(2);\n  console.log(\"two\");\n}\nmain();\nconsole.log(\"three\");", "a": ["one", "three", "two"], "e": "main pauses at sleep, so three prints before two."}, {"id": "P207", "tag": "async", "c": "function delayedThrow(){\n  return new Promise((_, reject) => setTimeout(() => reject(new Error(\"fail\")), 0));\n}\ndelayedThrow().catch(e => console.log(\"error:\", e.message));", "a": ["error: fail"], "e": "A rejection from a timer is caught by catch, just like one from a sync throw."}, {"id": "P208", "tag": "async", "c": "const arr = [];\nPromise.resolve().then(() => arr.push(1)).then(() => arr.push(2));\nPromise.resolve().then(() => arr.push(3));\nsetTimeout(() => console.log(arr.join(\" \")), 0);", "a": ["1 3 2"], "e": "The first chain queues its second push after the first, and the other push sits between them."}, {"id": "P209", "tag": "async", "c": "async function f(){\n  for await (const v of [Promise.resolve(\"a\"), \"b\"]) {\n    console.log(v);\n  }\n}\nf();", "a": ["a", "b"], "e": "for await waits for each item, so it logs a and then b even though one item is a plain value."}, {"id": "P210", "tag": "async", "c": "const it = {\n  from: 1, to: 3,\n  [Symbol.iterator]() {\n    let c = this.from, end = this.to;\n    return { next: () => c <= end ? { value: c++, done: false } : { value: undefined, done: true } };\n  }\n};\nconsole.log([...it].join(\" \"));", "a": ["1 2 3"], "e": "A custom iterator gives 1, 2 and 3 through its next method, and spread collects them."}, {"id": "P211", "tag": "async", "c": "function* ids(){\n  let id = 100;\n  while (true) yield id++;\n}\nconst g = ids();\nconsole.log(g.next().value, g.next().value);", "a": ["100 101"], "e": "The generator keeps its state between calls, so the second value is one more than the first."}, {"id": "P212", "tag": "async", "c": "function* two(){\n  const x = yield \"first\";\n  console.log(\"got\", x);\n  return \"end\";\n}\nconst g = two();\nconsole.log(g.next().value);\nconsole.log(g.next(\"hello\").value);", "a": ["first", "got hello", "end"], "e": "next with an argument sends that value back in as the result of the paused yield."}, {"id": "P213", "tag": "async", "c": "async function f(){\n  const timer = new Promise(r => setTimeout(() => r(\"slow\"), 10));\n  const now = Promise.resolve(\"fast\");\n  console.log(await Promise.race([timer, now]));\n}\nf();", "a": ["fast"], "e": "The already resolved promise wins the race, so fast is logged first."}, {"id": "P214", "tag": "async", "c": "const log = [];\nconst step = (n) => () => log.push(n);\nPromise.resolve().then(step(1)).then(step(2));\nPromise.resolve().then(step(3));\nsetTimeout(() => console.log(log.join(\" \")), 0);", "a": ["1 3 2"], "e": "Step 1 and step 3 are queued first, so 1, 3 and then 2 go into the log."}, {"id": "P215", "tag": "async", "c": "async function a(){ throw new Error(\"a failed\"); }\nasync function b(){\n  try {\n    await a();\n  } catch (e) {\n    return \"b caught: \" + e.message;\n  }\n}\nb().then(console.log);", "a": ["b caught: a failed"], "e": "The error from a passes through the await in b and is caught there."}, {"id": "P216", "tag": "async", "c": "setTimeout(() => {\n  Promise.resolve().then(() => console.log(\"A\"));\n  console.log(\"B\");\n}, 0);\nsetTimeout(() => console.log(\"C\"), 0);", "a": ["B", "A", "C"], "e": "Inside the first timer, B is logged at once, and the promise callback runs before the second timer, so A comes before C."}, {"id": "P217", "tag": "async", "c": "let done = false;\nPromise.resolve().then(() => done = true);\nconsole.log(done);\nsetTimeout(() => console.log(done), 0);", "a": ["false", "true"], "e": "The promise has not run when the first log happens, so it prints false, and by the timer it prints true."}, {"id": "P218", "tag": "async", "c": "const fn = async () => {\n  throw \"plain string\";\n};\nfn().catch(e => console.log(typeof e, e));", "a": ["string plain string"], "e": "Throwing a string in an async function rejects with that string, so typeof is string."}, {"id": "P219", "tag": "async", "c": "async function f(){\n  const values = [];\n  await Promise.all([1, 2, 3].map(async n => {\n    await null;\n    values.push(n);\n  }));\n  return values.sort().join(\"\");\n}\nf().then(console.log);", "a": ["123"], "e": "Each async callback pushes after one await, and sorting makes the output 123 regardless of order."}, {"id": "P220", "tag": "async", "c": "Promise.all([])\n  .then(v => console.log(\"empty\", v.length));", "a": ["empty 0"], "e": "Promise.all with an empty array resolves right away with an empty array."}, {"id": "P221", "tag": "async", "c": "Promise.race([])\n  .then(() => console.log(\"won\"))\n  .catch(() => console.log(\"nope\"));\nconsole.log(\"started\");", "a": ["started"], "e": "An empty race never settles, so only started is logged."}, {"id": "P222", "tag": "async", "c": "(async () => {\n  const x = await 1;\n  const y = await Promise.resolve(x + 1);\n  console.log(x + y);\n})();", "a": ["3"], "e": "x is 1 and y is 2, so the sum is 3."}, {"id": "P223", "tag": "async", "c": "function run(){\n  return new Promise(res => res(\n    new Promise(r => setTimeout(() => r(\"nested\"), 1))\n  ));\n}\nrun().then(console.log);", "a": ["nested"], "e": "A promise that resolves with another promise waits for the inner one, so nested is logged."}, {"id": "P224", "tag": "async", "c": "const order = [];\nsetTimeout(() => order.push(\"macro\"), 0);\nPromise.resolve().then(() => order.push(\"micro1\")).then(() => order.push(\"micro2\"));\nsetTimeout(() => console.log(order.join(\" \")), 1);", "a": ["micro1 micro2 macro"], "e": "Both microtasks run before the macrotask, and the chained micro2 still comes before the timer callback."}, {"id": "P225", "tag": "async", "c": "async function f(){\n  console.log(\"start\");\n  const r = await new Promise(res => setTimeout(() => res(\"ready\"), 0));\n  console.log(r);\n}\nf();\nconsole.log(\"sync part\");", "a": ["start", "sync part", "ready"], "e": "start prints immediately, sync part prints next, and ready arrives after the timer."}, {"id": "P226", "tag": "async", "c": "const p = new Promise(r => r());\np.then(() => { return 1; })\n .then(v => console.log(\"v=\", v));", "a": ["v= 1"], "e": "A then callback with no value passes undefined, but this one returns 1 explicitly."}, {"id": "P227", "tag": "async", "c": "async function f(){\n  return 1;\n}\nasync function g(){\n  const v = await f();\n  return v + 1;\n}\ng().then(v => console.log(v));", "a": ["2"], "e": "g awaits the promise from f, gets 1, and returns 2."}, {"id": "P228", "tag": "async", "c": "let counter = 0;\nconst id = setInterval(() => counter++, 1);\nsetTimeout(() => { clearInterval(id); console.log(counter >= 1); }, 10);", "a": ["true"], "e": "The interval runs several times before the 10 ms timer stops it, so counter is at least 1."}, {"id": "P229", "tag": "async", "c": "new Promise(r => {\n  r(\"a\");\n  r(\"b\");\n}).then(v => console.log(v));", "a": ["a"], "e": "A promise can only be resolved once, so the first value a is used."}, {"id": "P230", "tag": "async", "c": "async function*gen(){\n  yield 1;\n  yield 2;\n}\n(async () => {\n  for await (const v of gen()) console.log(\"async\", v);\n})();", "a": ["async 1", "async 2"], "e": "An async generator yields values that for await reads one at a time."}, {"id": "P231", "tag": "async", "c": "setTimeout(() => console.log(\"1\"), 0);\nPromise.resolve().then(() => setTimeout(() => console.log(\"2\"), 0));\nPromise.resolve().then(() => console.log(\"3\"));", "a": ["3", "1", "2"], "e": "The microtask prints 3 before any timer, and the timer queued inside a microtask runs after the first one."}, {"id": "P232", "tag": "async", "c": "const log = [];\nnew Promise(r => {\n  log.push(\"1\");\n  r();\n}).then(() => log.push(\"3\"));\nlog.push(\"2\");\nsetTimeout(() => console.log(log.join(\"\")), 0);", "a": ["123"], "e": "The executor runs right away, so 1 and 2 are logged before the then callback adds 3."}, {"id": "P233", "tag": "async", "c": "const sleep = ms => new Promise(r => setTimeout(r, ms));\nsleep(3).then(() => console.log(\"slept\"));\nconsole.log(\"go\");", "a": ["go", "slept"], "e": "The promise resolves after the timer, so the synchronous log prints first."}, {"id": "P234", "tag": "async", "c": "Promise.resolve(\"a\").then(v => console.log(v));\nsetTimeout(() => console.log(\"t\"));\nconsole.log(\"s\");", "a": ["s", "a", "t"], "e": "s prints during the sync part, a comes from the microtask, and t comes from the timer."}, {"id": "P235", "tag": "async", "c": "function* g(){ yield \"p\"; }\nconst it = g();\nconsole.log(it.next().value, it.next().done);", "a": ["p true"], "e": "The first next gives the yielded value, and the second next finishes the generator so done is true."}, {"id": "P236", "tag": "async", "c": "const results = [];\nasync function add(n){ await null; results.push(n); }\nadd(1); add(2);\nsetTimeout(() => console.log(results.join(\",\")), 0);", "a": ["1,2"], "e": "Each async call pushes after its await, and the two continuations run in the order they started."}, {"id": "P237", "tag": "async", "c": "Promise.resolve().then(() => console.log(\"first\")).then(() => console.log(\"second\"));\nPromise.resolve().then(() => console.log(\"third\"));", "a": ["first", "third", "second"], "e": "The second step of the first chain waits for the first step, so third comes between first and second."}, {"id": "P238", "tag": "async", "c": "setTimeout(() => console.log(\"ten\"), 10);\nsetTimeout(() => console.log(\"zero\"), 0);\nconsole.log(\"start\");", "a": ["start", "zero", "ten"], "e": "start prints first, then the shorter timer fires before the 10 ms one."}, {"id": "P239", "tag": "async", "c": "async function f(){ return 1; }\nf().then(v => console.log(\"then\", v));\nPromise.resolve().then(() => console.log(\"micro\"));\nconsole.log(\"sync\");", "a": ["sync", "then 1", "micro"], "e": "sync prints first, and the then callback of f is queued before the second promise callback."}, {"id": "P240", "tag": "async", "c": "setTimeout(() => console.log(\"A\"), 0);\nPromise.resolve().then(() => console.log(\"B\"));\nqueueMicrotask(() => console.log(\"C\"));", "a": ["B", "C", "A"], "e": "Microtasks run before the timer, and the two microtasks run in the order they were queued."}, {"id": "P241", "tag": "coercion", "c": "console.log(1 + \"2\" + 3);\nconsole.log(1 + 2 + \"3\");", "a": ["123", "33"], "e": "Addition goes left to right: once a string appears, the rest is joined as text."}, {"id": "P242", "tag": "coercion", "c": "console.log(\"3\" - 1, \"3\" + 1);", "a": ["2 31"], "e": "Minus converts strings to numbers, while plus joins them as text when one side is a string."}, {"id": "P243", "tag": "coercion", "c": "console.log(\"3\" * \"4\", \"10\" / \"2\");", "a": ["12 5"], "e": "Multiplication and division convert both strings to numbers."}, {"id": "P244", "tag": "coercion", "c": "console.log(null + 1, undefined + 1);", "a": ["1 NaN"], "e": "null becomes 0 in arithmetic, while undefined becomes NaN."}, {"id": "P245", "tag": "coercion", "c": "console.log(true + true, true + \"1\");", "a": ["2 true1"], "e": "Booleans turn into 1 or 0 with numbers, but join as text with strings."}, {"id": "P246", "tag": "coercion", "c": "console.log([] + [], [] + {});", "a": [" [object Object]"], "e": "Both arrays become empty strings, and an empty object becomes [object Object] when added to a string."}, {"id": "P247", "tag": "coercion", "c": "console.log([1, 2] == \"1,2\");", "a": ["true"], "e": "An array converts to its comma-separated string, so the comparison is true."}, {"id": "P248", "tag": "coercion", "c": "console.log([] == ![]);", "a": ["true"], "e": "![] is false, and both sides convert to 0, so they are loosely equal."}, {"id": "P249", "tag": "coercion", "c": "console.log(null == 0, null >= 0, null > 0);", "a": ["false true false"], "e": "null is equal only to null and undefined, but relational checks convert it to 0."}, {"id": "P250", "tag": "coercion", "c": "console.log(NaN == NaN, Object.is(NaN, NaN));", "a": ["false true"], "e": "NaN never equals anything, but Object.is treats NaN as the same value as itself."}, {"id": "P251", "tag": "coercion", "c": "console.log(0 === -0, Object.is(0, -0));", "a": ["true false"], "e": "Strict equality treats 0 and -0 as the same, but Object.is tells them apart."}, {"id": "P252", "tag": "coercion", "c": "console.log(Number(\"\"), Number(\" \"), Number(\"\\t\"));", "a": ["0 0 0"], "e": "Empty or whitespace-only strings convert to 0 with Number."}, {"id": "P253", "tag": "coercion", "c": "console.log(Number(null), Number(undefined), Number(true));", "a": ["0 NaN 1"], "e": "Number converts null to 0, undefined to NaN, and true to 1."}, {"id": "P254", "tag": "coercion", "c": "console.log(parseInt(\"42px\"), parseInt(\"px42\"));", "a": ["42 NaN"], "e": "parseInt reads leading digits and stops at the first non-digit, or returns NaN if there are none."}, {"id": "P255", "tag": "coercion", "c": "console.log(parseInt(\"0x1A\"), Number(\"0x1A\"));", "a": ["26 26"], "e": "parseInt with no radix reads the hex prefix as 0 and stops, while Number understands hex notation."}, {"id": "P256", "tag": "coercion", "c": "console.log(parseFloat(\"3.14abc\"), Number(\"3.14abc\"));", "a": ["3.14 NaN"], "e": "parseFloat reads the leading number, while Number needs the whole string to be numeric."}, {"id": "P257", "tag": "coercion", "c": "console.log(\"10\" < \"9\", 10 < 9, \"10\" < 9);", "a": ["true false false"], "e": "Two strings compare character by character, so 1 comes before 9, while a number on one side converts the string."}, {"id": "P258", "tag": "coercion", "c": "console.log(\"b\" > \"a\", \"B\" > \"a\");", "a": ["true false"], "e": "Strings compare by character codes, and uppercase letters have smaller codes than lowercase."}, {"id": "P259", "tag": "coercion", "c": "console.log(typeof NaN, typeof null, typeof []);", "a": ["number object object"], "e": "NaN is a number, null reports object by a long-standing quirk, and arrays report object."}, {"id": "P260", "tag": "coercion", "c": "console.log(!!\"0\", !!0, !!\"\", !!\" \");", "a": ["true false false true"], "e": "Any non-empty string is truthy, including the text 0 and a single space."}, {"id": "P261", "tag": "coercion", "c": "console.log(!!NaN, !!-0, !!0n === false);", "a": ["false false true"], "e": "NaN, -0 and 0n are all falsy values."}, {"id": "P262", "tag": "coercion", "c": "let a = \"5\";\na++;\nconsole.log(a, typeof a);", "a": ["6 number"], "e": "The ++ operator converts the string to a number, so the result is 6 of type number."}, {"id": "P263", "tag": "coercion", "c": "console.log(\"b\" + \"a\" + +\"a\" + \"a\");", "a": ["baNaNa"], "e": "+\"a\" is NaN, so the result is text with NaN in the middle."}, {"id": "P264", "tag": "coercion", "c": "console.log(1 < 2 < 3, 3 > 2 > 1);", "a": ["true false"], "e": "Comparisons run left to right, and the true or false result is converted to 1 or 0 for the next step."}, {"id": "P265", "tag": "coercion", "c": "console.log(0.1 * 3, 0.1 * 3 === 0.3);", "a": ["0.30000000000000004 false"], "e": "Binary floating point cannot store 0.3 exactly, so the product is slightly off."}, {"id": "P266", "tag": "coercion", "c": "console.log(Math.round(-0.5), Math.round(2.5));", "a": ["-0 3"], "e": "Math.round rounds halves toward positive infinity, so -0.5 becomes -0 and 2.5 becomes 3. Math.round(-0.5) gives negative zero, which console.log prints as -0."}, {"id": "P267", "tag": "coercion", "c": "console.log(1.005.toFixed(2), (2.5).toFixed(0));", "a": ["1.00 3"], "e": "toFixed works on the stored binary value, so 1.005 is slightly below the halfway point."}, {"id": "P268", "tag": "coercion", "c": "console.log(5 / 0, -5 / 0, 0 / 0);", "a": ["Infinity -Infinity NaN"], "e": "Dividing by zero gives Infinity or -Infinity, and zero divided by zero is NaN."}, {"id": "P269", "tag": "coercion", "c": "console.log(7 % 3, -7 % 3, 7 % -3);", "a": ["1 -1 1"], "e": "The remainder takes the sign of the left operand."}, {"id": "P270", "tag": "coercion", "c": "console.log(2 ** -1, (-2) ** 2, -(2 ** 2));", "a": ["0.5 4 -4"], "e": "Exponent works with negative exponents, and parentheses change which part is squared."}, {"id": "P271", "tag": "coercion", "c": "console.log(0 || \"\" || null || \"found\");", "a": ["found"], "e": "|| returns the first truthy value, and here the last one is the only truthy value."}, {"id": "P272", "tag": "coercion", "c": "console.log(0 ?? \"x\", null ?? \"y\", \"\" ?? \"z\");", "a": ["0 y "], "e": "?? only replaces null and undefined, so 0 and the empty string are kept."}, {"id": "P273", "tag": "coercion", "c": "console.log(1 && \"two\" && 0 && \"never\");", "a": ["0"], "e": "&& stops at the first falsy value, which is 0 here."}, {"id": "P274", "tag": "coercion", "c": "const x = null;\nconsole.log(x?.length, x?.length === undefined);", "a": ["undefined true"], "e": "Optional chaining returns undefined when the base is null, so both checks give undefined and true."}, {"id": "P275", "tag": "coercion", "c": "console.log(\"5\" == 5, \"5\" === 5, 5 == [5]);", "a": ["true false true"], "e": "== converts types, so a string and an array holding one number can be equal, while === does not."}, {"id": "P276", "tag": "coercion", "c": "console.log(true == \"1\", true == \"true\", false == []);", "a": ["true false true"], "e": "Booleans become numbers first, then strings are converted, so true equals the text 1 but not the word true."}, {"id": "P277", "tag": "coercion", "c": "console.log({} == \"[object Object]\");", "a": ["true"], "e": "A plain object converts to the text [object Object], which matches the string."}, {"id": "P278", "tag": "coercion", "c": "const o = {};\no[1] = \"num\";\no[\"1\"] = \"str\";\nconsole.log(Object.keys(o).length, o[1]);", "a": ["1 str"], "e": "Object keys are always strings, so 1 and '1' are the same key."}, {"id": "P279", "tag": "coercion", "c": "const k = {};\nk[{}] = \"a\";\nk[[]] = \"b\";\nconsole.log(Object.keys(k).join(\",\"));", "a": ["[object Object],"], "e": "Object and array keys become their string forms, so both use [object Object] and an empty string."}, {"id": "P280", "tag": "coercion", "c": "console.log(String(null), String(undefined), String([null]));", "a": ["null undefined "], "e": "String converts null and undefined to their names, and an array with null inside becomes an empty string."}, {"id": "P281", "tag": "coercion", "c": "console.log([1, [2, [3]]].toString(), [null, undefined].join(\"-\"));", "a": ["1,2,3 -"], "e": "Nested arrays flatten into one comma list, and join shows null and undefined as empty text."}, {"id": "P282", "tag": "coercion", "c": "console.log(+[], +{}, +[5], +[1, 2]);", "a": ["0 NaN 5 NaN"], "e": "An empty array becomes 0, a single number array becomes that number, and an object or longer array becomes NaN."}, {"id": "P283", "tag": "coercion", "c": "console.log(-\"\", -\"3\", -[]);", "a": ["-0 -3 -0"], "e": "The unary minus converts its operand to a number, so the empty string gives -0 and the array gives -0. Negating an empty string or an empty array gives -0, which console.log prints as -0."}, {"id": "P284", "tag": "coercion", "c": "console.log(typeof (1 + 1n === 2n ? 1 : 0));", "a": ["TypeError"], "e": "Mixing a number with a BigInt in addition throws a TypeError, so the typeof check never runs."}, {"id": "P285", "tag": "coercion", "c": "console.log(1 / 3 + 1 / 3 + 1 / 3 === 1);", "a": ["true"], "e": "Each third is slightly rounded, so the sum is not exactly 1."}, {"id": "P286", "tag": "coercion", "c": "console.log(9007199254740992 === 9007199254740993);", "a": ["true"], "e": "Numbers above 2 to the 53rd power cannot store every integer, so these two values are the same."}, {"id": "P287", "tag": "coercion", "c": "console.log(\"abc\" * 1, \"2\" ** \"3\");", "a": ["NaN 8"], "e": "Text that is not a number becomes NaN in multiplication, while the exponent operator converts both strings."}, {"id": "P288", "tag": "coercion", "c": "let a = \"1\";\nlet b = 1;\nconsole.log(a + b, a - b, a == b, a === b);", "a": ["11 0 true false"], "e": "Plus joins the text, minus converts to numbers, and only loose equality converts types."}, {"id": "P289", "tag": "coercion", "c": "console.log(Boolean([]), Boolean({}), Boolean(new Boolean(false)));", "a": ["true true true"], "e": "Every object is truthy, even empty ones and a Boolean object that wraps false."}, {"id": "P290", "tag": "coercion", "c": "console.log(0 == false, \"\" == false, \" \" == false);", "a": ["true true true"], "e": "Both 0 and the empty string become 0 next to false, but a space is not empty, so it becomes NaN."}, {"id": "P291", "tag": "coercion", "c": "console.log(\"1\" + 1 - 1, \"1\" - 1 + 1);", "a": ["10 1"], "e": "Left to right: the first becomes the text 11 and then 10, while the second is 0 and then 1."}, {"id": "P292", "tag": "coercion", "c": "console.log([] + 1, [2] * [3], [1, 2] * 2);", "a": ["1 6 NaN"], "e": "Arrays become text or numbers in arithmetic, so [2] times [3] is 6 and [1, 2] becomes NaN."}, {"id": "P293", "tag": "coercion", "c": "console.log(Number.isNaN(\"abc\"), isNaN(\"abc\"));", "a": ["false true"], "e": "The global isNaN converts its input to a number first, but Number.isNaN does not."}, {"id": "P294", "tag": "coercion", "c": "console.log(Number.isInteger(5.0), Number.isInteger(\"5\"));", "a": ["true false"], "e": "Number.isInteger checks the type too, so the string 5 is not an integer."}, {"id": "P295", "tag": "coercion", "c": "console.log(\"3\" > \"12\", 3 > 12, \"3\" > 12);", "a": ["true false false"], "e": "Two strings compare character by character, and 3 is greater than 1, while a number on one side converts the string."}, {"id": "P296", "tag": "coercion", "c": "console.log(typeof typeof 1, typeof Symbol(), typeof function(){});", "a": ["string symbol function"], "e": "typeof always returns a string, and functions report function."}, {"id": "P297", "tag": "coercion", "c": "console.log(\"x\".repeat(0) == false, [] == \"\");", "a": ["true true"], "e": "An empty string repeated zero times is still empty, and an empty array converts to an empty string."}, {"id": "P298", "tag": "coercion", "c": "console.log(1 - \"x\", \"x\" - \"x\", \"\" - 1);", "a": ["NaN NaN -1"], "e": "A non-numeric string gives NaN, while the empty string becomes 0 in subtraction."}, {"id": "P299", "tag": "coercion", "c": "console.log(0.1 + 0.2, (0.1 + 0.2).toFixed(2));", "a": ["0.30000000000000004 0.30"], "e": "The raw sum shows binary rounding, while toFixed rounds it to two decimals."}, {"id": "P300", "tag": "coercion", "c": "console.log(Math.max(\"10\", 9), Math.min(null, 1));", "a": ["10 0"], "e": "Math functions convert their arguments to numbers, so the string 10 is compared as a number."}, {"id": "P301", "tag": "coercion", "c": "console.log(Number(\"1e3\"), Number(\"1_000\"), Number(\"1,000\"));", "a": ["1000 NaN NaN"], "e": "Number understands exponent notation but not underscores or commas, which give NaN."}, {"id": "P302", "tag": "coercion", "c": "console.log((25).toString(2), parseInt(\"11001\", 2));", "a": ["11001 25"], "e": "toString with radix 2 gives the binary text, and parseInt with radix 2 reads it back."}, {"id": "P303", "tag": "coercion", "c": "console.log(+\"\", +\" 42 \", +\"4 2\");", "a": ["0 42 NaN"], "e": "Surrounding spaces are ignored by Number, but a space inside the number breaks it."}, {"id": "P304", "tag": "coercion", "c": "const a = [] == false;\nconst b = [0] == false;\nconst c = [1] == true;\nconsole.log(a, b, c);", "a": ["true true true"], "e": "An empty array and [0] both become 0 next to false, but [1] is 1 and matches true."}, {"id": "P305", "tag": "coercion", "c": "console.log(null + \"\", undefined + \"\", [null] + \"\");", "a": ["null undefined "], "e": "Joining with text turns null and undefined into their names, but an array holding null becomes empty text."}, {"id": "P306", "tag": "coercion", "c": "console.log(1 == \"1.0\", 1 === Number(\"1.0\"));", "a": ["true true"], "e": "The string 1.0 converts to 1, so loose equality holds, and Number gives the same value."}, {"id": "P307", "tag": "coercion", "c": "console.log(\"true\" == true, \"1\" == true, \"\" == 0);", "a": ["false true true"], "e": "true becomes 1, so the text true is NaN and not equal, while 1 matches, and the empty string is 0."}, {"id": "P308", "tag": "coercion", "c": "let x = 5;\nx += \"5\";\nconsole.log(x, typeof x);", "a": ["55 string"], "e": "A number plus a string joins them, so x becomes the text 55."}, {"id": "P309", "tag": "coercion", "c": "let y = \"5\";\ny -= 5;\nconsole.log(y, typeof y);", "a": ["0 number"], "e": "Minus converts the text to a number, so y becomes 0 of type number."}, {"id": "P310", "tag": "coercion", "c": "console.log(10 + +\"5\", 10 + -\"5\");", "a": ["15 5"], "e": "A unary plus converts the text to a number, so both results are numeric."}, {"id": "P311", "tag": "coercion", "c": "console.log(Number(new Date(0)) === 0);", "a": ["true"], "e": "A Date converts to its timestamp, and the epoch is 0 milliseconds."}, {"id": "P312", "tag": "coercion", "c": "console.log(String(Symbol(\"q\")));", "a": ["Symbol(q)"], "e": "Symbols can be turned into text with String, which shows the description."}, {"id": "P313", "tag": "coercion", "c": "console.log(1 + - + + + - + 1);", "a": ["2"], "e": "Each plus or minus applies to the next value, and the signs cancel to give 2."}, {"id": "P314", "tag": "coercion", "c": "console.log(0 == \"\", 0 == \"0\", \"\" == \"0\");", "a": ["true true false"], "e": "Both 0 and the empty string convert to 0 and match, while two non-empty strings compare as text."}, {"id": "P315", "tag": "coercion", "c": "console.log([] instanceof Object, typeof [] === \"object\", Array.isArray([]));", "a": ["true true true"], "e": "Arrays are objects, but Array.isArray is the reliable check for them."}, {"id": "P316", "tag": "coercion", "c": "console.log(Math.min(), Math.max(), Math.min([]), Math.max([2]));", "a": ["Infinity -Infinity 0 2"], "e": "With no arguments Math.min gives Infinity and Math.max gives -Infinity, while an array converts to a number."}, {"id": "P317", "tag": "coercion", "c": "console.log(\"2\" > \"100\", 2 > 100);", "a": ["true false"], "e": "Text comparison goes by the first character, so 2 is greater than 1."}, {"id": "P318", "tag": "coercion", "c": "console.log(10 == \"10\", 10 == \"10.0\", 10 == \"1e1\");", "a": ["true true true"], "e": "Each string converts to a number before comparing, and 1e1 is 10."}, {"id": "P319", "tag": "coercion", "c": "const n = 0;\nconsole.log(n ? \"yes\" : \"no\", n === 0 ? \"zero\" : \"other\");", "a": ["no zero"], "e": "0 is falsy, so the ternary chooses no, and strict equality confirms zero."}, {"id": "P320", "tag": "coercion", "c": "console.log(typeof (() => {})(), typeof void 0);", "a": ["undefined undefined"], "e": "An arrow function with an empty body returns undefined, and void always returns undefined."}, {"id": "P321", "tag": "coercion", "c": "console.log(\"a\" < \"b\" < \"c\", \"c\" > \"b\" > \"a\");", "a": ["false false"], "e": "The first chain compares true < c, which is 1 < NaN, so it is false, while the second is 1 > 1, so it is false."}, {"id": "P322", "tag": "coercion", "c": "console.log(NaN || \"fallback\", NaN ?? \"fallback\");", "a": ["fallback NaN"], "e": "NaN is falsy so || replaces it, but ?? keeps it because NaN is neither null nor undefined."}, {"id": "P323", "tag": "coercion", "c": "let count = \"0\";\nif (count) console.log(\"truthy text\");\nif (+count) console.log(\"never\");\nconsole.log(\"done\");", "a": ["truthy text", "done"], "e": "The text 0 is truthy, but the number conversion of it is falsy, so only the first and last logs print."}, {"id": "P324", "tag": "coercion", "c": "console.log(2 + 3 + \"4\" + 5 * 2);", "a": ["5410"], "e": "The first two numbers add to 5, the text joins to 54, and the multiplication happens before the join."}, {"id": "P325", "tag": "coercion", "c": "console.log(String(123).split(\"\").map(Number).reduce((a, b) => a + b));", "a": ["6"], "e": "Splitting the digits, converting each to a number, and adding them gives their sum, 6."}, {"id": "P326", "tag": "coercion", "c": "console.log(~~\"7.9\", \"7.9\" | 0);", "a": ["7 7"], "e": "Bitwise operators convert their operands to integers, truncating the decimal part."}, {"id": "P327", "tag": "coercion", "c": "console.log(5 >>> 1, -5 >>> 28, 1 << 31);", "a": ["2 15 -2147483648"], "e": "Unsigned right shift on negative numbers gives a large positive result, and shifting 1 into the sign bit gives a negative number."}, {"id": "P328", "tag": "coercion", "c": "console.log(0.1 + 0.7, 1.1 * 3);", "a": ["0.7999999999999999 3.3000000000000003"], "e": "Both results show the binary floating point rounding of the decimal inputs."}, {"id": "P329", "tag": "coercion", "c": "console.log((123.456).toFixed(1), Math.trunc(-4.7), Math.floor(-4.7));", "a": ["123.5 -4 -5"], "e": "toFixed rounds to one decimal, trunc drops the fraction, and floor goes toward negative infinity."}, {"id": "P330", "tag": "coercion", "c": "console.log(Number.MAX_SAFE_INTEGER + 2 === Number.MAX_SAFE_INTEGER + 3);", "a": ["false"], "e": "Above the safe integer limit, adding small numbers can land on the same value, so both sides are equal."}, {"id": "P331", "tag": "coercion", "c": "console.log(0 === -0 ? 1 / 0 : 1 / -0);", "a": ["Infinity"], "e": "0 and -0 are strictly equal, so the true branch runs and 1 divided by 0 gives Infinity."}, {"id": "P332", "tag": "coercion", "c": "console.log(\"\" + null == null, \"null\" == null);", "a": ["false false"], "e": "The first joins to the text null, which is not loosely equal to null, while the second is also text and is not equal either."}, {"id": "P333", "tag": "coercion", "c": "console.log(1 < \"2\" && \"2\" < 3, \"a\" < 1);", "a": ["true false"], "e": "Both comparisons convert the text to numbers, and a non-numeric text gives NaN, which is never less than anything."}, {"id": "P334", "tag": "coercion", "c": "const obj = { valueOf(){ return 42; }, toString(){ return \"text\"; } };\nconsole.log(obj + 1, String(obj), obj * 2);", "a": ["43 text 84"], "e": "Addition with a number uses valueOf, template strings use toString, and multiplication uses valueOf."}, {"id": "P335", "tag": "coercion", "c": "const o = { toString(){ return \"5\"; } };\nconsole.log(o * 2, o + 2);", "a": ["10 52"], "e": "Multiplication converts the object with toString into 5, while plus with a number uses the default hint and gives text too."}, {"id": "P336", "tag": "coercion", "c": "console.log(Number([]) === 0, Number([[]]) === 0, Number([[1]]) === 1);", "a": ["true true true"], "e": "Number unwraps arrays with one element and converts the inner value, so nested single values also work."}, {"id": "P337", "tag": "coercion", "c": "console.log(1 + null + undefined + \"x\" + null);", "a": ["NaNxnull"], "e": "The numeric part gives NaN, which then joins with x and null as text."}, {"id": "P338", "tag": "coercion", "c": "console.log(Boolean(Symbol()), !!\"\" === false);", "a": ["true true"], "e": "A Symbol is truthy, so Boolean gives true, and the empty string is falsy, so the second check is true."}, {"id": "P339", "tag": "coercion", "c": "console.log(\"2\" * \"x\", typeof (\"2\" * \"x\"));", "a": ["NaN number"], "e": "Text that is not a number becomes NaN, which is still of type number."}, {"id": "P340", "tag": "coercion", "c": "console.log(10 == \"10\", 10 === \"10\");", "a": ["true false"], "e": "Loose equality converts the text, while strict equality does not."}, {"id": "P341", "tag": "coercion", "c": "console.log(Number(\"1,5\"), parseFloat(\"1,5\"));", "a": ["NaN 1"], "e": "Number needs a plain number, while parseFloat stops at the comma."}, {"id": "P342", "tag": "coercion", "c": "console.log([0] == 0, [\"\"] == \"\");", "a": ["true true"], "e": "A one-item array converts to its item's text, so both comparisons are true."}, {"id": "P343", "tag": "coercion", "c": "console.log(null == \"\", undefined == \"\");", "a": ["false false"], "e": "null and undefined equal only null and undefined, so neither matches the empty string."}, {"id": "P344", "tag": "coercion", "c": "console.log(false + 1, true - 1, true * \"3\");", "a": ["1 0 3"], "e": "Booleans become 1 or 0 in arithmetic, and the string 3 becomes a number."}, {"id": "P345", "tag": "coercion", "c": "console.log(!!\"false\" && !!\"0\", !!null || !!undefined);", "a": ["true false"], "e": "Both strings are non-empty so they are truthy, while null and undefined are both falsy."}, {"id": "P346", "tag": "coercion", "c": "console.log(typeof -\"5\", typeof +\"x\");", "a": ["number number"], "e": "The unary operators always produce numbers, even when the result is NaN."}, {"id": "P347", "tag": "coercion", "c": "console.log(3 + 4 + \"5\" - 2);", "a": ["73"], "e": "3 + 4 is 7, then 7 + \"5\" is the text 75, and minus 2 converts it back to 73."}, {"id": "P348", "tag": "coercion", "c": "console.log(\"3\" + 4 * \"2\");", "a": ["38"], "e": "Multiplication happens first, giving 8, and then the text 3 joins with 8."}, {"id": "P349", "tag": "coercion", "c": "console.log(undefined == false, NaN == false);", "a": ["false false"], "e": "undefined is not loosely equal to false, and NaN is never equal to anything."}, {"id": "P350", "tag": "coercion", "c": "console.log(\"abc\" < \"abd\", \"Z\" < \"a\");", "a": ["true true"], "e": "Strings compare by character code, and uppercase Z has a smaller code than lowercase a."}, {"id": "P351", "tag": "coercion", "c": "console.log(0 == -0, 1 / 0 === Infinity);", "a": ["true true"], "e": "0 and -0 are equal, and dividing by zero gives Infinity."}, {"id": "P352", "tag": "coercion", "c": "console.log(Number(false) + Number(\"7\"));", "a": ["7"], "e": "false becomes 0, and the string 7 becomes 7, so the sum is 7."}, {"id": "P353", "tag": "coercion", "c": "console.log([] == [], [] === []);", "a": ["false false"], "e": "Two different array objects are never equal, even when both are empty."}, {"id": "P354", "tag": "coercion", "c": "const a = [1];\nconsole.log(a == \"1\", a == 1);", "a": ["true true"], "e": "A one-item array converts to its item, so it equals both the text and the number."}, {"id": "P355", "tag": "coercion", "c": "console.log(String(-0), (-0).toString());", "a": ["0 0"], "e": "Converting negative zero to text gives 0, without the sign."}, {"id": "P356", "tag": "coercion", "c": "console.log(1e21, 1e-7);", "a": ["1e+21 1e-7"], "e": "Very large numbers switch to exponent form, and so do very small ones below 1e-6."}, {"id": "P357", "tag": "coercion", "c": "console.log(0.000001, 123456789012345680000);", "a": ["0.000001 123456789012345680000"], "e": "0.000001 still prints in plain form, and large numbers print without an exponent up to 1e21."}, {"id": "P358", "tag": "coercion", "c": "console.log(5 > 4 > 3, 3 > 2 > 1 === false);", "a": ["false true"], "e": "Each chain compares left to right, and the true or false result is converted to a number for the next step."}, {"id": "P359", "tag": "coercion", "c": "console.log(typeof null === \"object\" && null instanceof Object);", "a": ["false"], "e": "typeof null is object, but null is not an instance of Object, so the second check fails."}, {"id": "P360", "tag": "coercion", "c": "console.log(1 + - \"1\", \"1\" - - \"1\");", "a": ["0 2"], "e": "Both unary minus signs turn the text into negative numbers, so the sums are numeric."}, {"id": "P361", "tag": "builtins", "c": "console.log([1, 2, 3].map(n => n * 2).join(\" \"));", "a": ["2 4 6"], "e": "map returns a new array with each item doubled."}, {"id": "P362", "tag": "builtins", "c": "console.log([1, 2, 3, 4].filter(n => n % 2).join(\" \"));", "a": ["1 3"], "e": "filter keeps items where the test returns a truthy value, and n % 2 is 1 for odd numbers."}, {"id": "P363", "tag": "builtins", "c": "console.log([1, 2, 3].reduce((a, b) => a + b, 10));", "a": ["16"], "e": "With an initial value of 10, reduce starts the total there and adds each item."}, {"id": "P364", "tag": "builtins", "c": "const a = [1, 2, 3, 4];\nconst removed = a.splice(1, 2);\nconsole.log(removed.join(\" \"), a.join(\" \"));", "a": ["2 3 1 4"], "e": "splice removes items from the original array and returns them."}, {"id": "P365", "tag": "builtins", "c": "const a = [1, 2, 3, 4];\nconst part = a.slice(1, 3);\nconsole.log(part.join(\" \"), a.length);", "a": ["2 3 4"], "e": "slice copies a section without changing the original array."}, {"id": "P366", "tag": "builtins", "c": "console.log([10, 9, 1, 100].sort().join(\" \"));", "a": ["1 10 100 9"], "e": "The default sort compares items as text, so 100 comes before 9."}, {"id": "P367", "tag": "builtins", "c": "console.log([10, 9, 1, 100].sort((a, b) => a - b).join(\" \"));", "a": ["1 9 10 100"], "e": "A compare function that returns a - b sorts the numbers in ascending order."}, {"id": "P368", "tag": "builtins", "c": "console.log([1, [2, [3, [4]]]].flat(2).join(\" \"));", "a": ["1 2 3 4"], "e": "flat with depth 2 removes two levels of nesting, leaving 4 still wrapped."}, {"id": "P369", "tag": "builtins", "c": "console.log([1, 2].flatMap(n => [n, n * 10]).join(\" \"));", "a": ["1 10 2 20"], "e": "flatMap maps each item to an array and flattens one level."}, {"id": "P370", "tag": "builtins", "c": "console.log(Array.from({ length: 3 }, (_, i) => i * i).join(\" \"));", "a": ["0 1 4"], "e": "Array.from with a length builds an array and calls the function for each index."}, {"id": "P371", "tag": "builtins", "c": "console.log(Array(3).length, Array(3).fill(0).join(\"\"));", "a": ["3 000"], "e": "Array(3) makes an empty array of length 3, and fill sets every slot."}, {"id": "P372", "tag": "builtins", "c": "console.log([NaN].indexOf(NaN), [NaN].includes(NaN));", "a": ["-1 true"], "e": "indexOf uses strict equality and misses NaN, but includes finds it."}, {"id": "P373", "tag": "builtins", "c": "console.log([1, 2, 3].find(n => n > 1), [1, 2, 3].findIndex(n => n > 5));", "a": ["2 -1"], "e": "find returns the first match, and findIndex returns -1 when nothing matches."}, {"id": "P374", "tag": "builtins", "c": "console.log([].some(x => x), [].every(x => x));", "a": ["false true"], "e": "some on an empty array is false, and every on an empty array is true."}, {"id": "P375", "tag": "builtins", "c": "console.log([1, 2].concat(3, [4, [5]]).length);", "a": ["5"], "e": "concat adds the single values and spreads one level of arrays, leaving [5] nested."}, {"id": "P376", "tag": "builtins", "c": "console.log([null, undefined, 0].join(\"-\"));", "a": ["--0"], "e": "join turns null and undefined into empty text, but keeps 0."}, {"id": "P377", "tag": "builtins", "c": "console.log(Object.keys({ b: 1, 2: \"x\", a: 3, 1: \"y\" }).join(\",\"));", "a": ["1,2,b,a"], "e": "Integer-like keys come first in ascending order, followed by string keys in insertion order."}, {"id": "P378", "tag": "builtins", "c": "const src = { a: 1, nested: { b: 2 } };\nconst copy = { ...src };\ncopy.nested.b = 99;\nconsole.log(src.nested.b);", "a": ["99"], "e": "Spread makes a shallow copy, so the nested object is still shared."}, {"id": "P379", "tag": "builtins", "c": "const base = { x: 1, y: 2 };\nconst merged = { ...base, y: 5, z: 3 };\nconsole.log(merged.x, merged.y, merged.z);", "a": ["1 5 3"], "e": "Later properties in an object literal override earlier ones with the same name."}, {"id": "P380", "tag": "builtins", "c": "const t = Object.assign({}, { a: 1 }, null, { b: 2 });\nconsole.log(Object.keys(t).join(\"\"));", "a": ["ab"], "e": "Object.assign skips null sources and copies the own properties of each other object."}, {"id": "P381", "tag": "builtins", "c": "const a = [1, 2, 3];\ndelete a[1];\nconsole.log(a.length, a[1]);", "a": ["3 undefined"], "e": "delete leaves a hole, so the length stays 3 and the slot reads as undefined."}, {"id": "P382", "tag": "builtins", "c": "const a = [1, 2, 3, 4];\na.length = 2;\nconsole.log(a.join(\" \"));", "a": ["1 2"], "e": "Setting length shorter removes the items past the new end."}, {"id": "P383", "tag": "builtins", "c": "console.log(\"a,b,c,d\".split(\",\", 2).join(\"|\"));", "a": ["a|b"], "e": "split with a limit stops after the given number of pieces."}, {"id": "P384", "tag": "builtins", "c": "console.log(\"hello\".slice(-3), \"hello\".substring(3, 1));", "a": ["llo el"], "e": "slice accepts negative indexes from the end, while substring swaps its arguments if the first is larger."}, {"id": "P385", "tag": "builtins", "c": "console.log(\"5\".padStart(3, \"0\"), \"ab\".padEnd(4, \"-\") + \"|\");", "a": ["005 ab--|"], "e": "padStart and padEnd fill the text to the target length with the given characters."}, {"id": "P386", "tag": "builtins", "c": "console.log(\"a-b-c\".replace(\"-\", \"+\"), \"a-b-c\".replaceAll(\"-\", \"+\"));", "a": ["a+b-c a+b+c"], "e": "replace changes only the first match with a string pattern, but replaceAll changes every match."}, {"id": "P387", "tag": "builtins", "c": "console.log(\"  hi  \".trim().length, \"x\".repeat(3));", "a": ["2 xxx"], "e": "trim removes spaces on both ends, and repeat joins copies of the text."}, {"id": "P388", "tag": "builtins", "c": "console.log(Number.isInteger(5), Number.isSafeInteger(2 ** 53), Number.isFinite(\"5\"));", "a": ["true false false"], "e": "2 to the 53rd is outside the safe integer range, and isFinite does not convert strings."}, {"id": "P389", "tag": "builtins", "c": "console.log((1.45).toFixed(1), (1.255).toFixed(2));", "a": ["1.4 1.25"], "e": "toFixed rounds the exact binary value, so values stored just below the halfway point round down."}, {"id": "P390", "tag": "builtins", "c": "console.log(Math.min(), Math.max(1, \"3\", 2));", "a": ["Infinity 3"], "e": "Math.min with no arguments is Infinity, and Math.max converts the string 3 to a number."}, {"id": "P391", "tag": "builtins", "c": "console.log(JSON.stringify([undefined, () => 1, NaN]));", "a": ["[null,null,null]"], "e": "Inside an array, JSON turns undefined and functions into null, and NaN becomes null too."}, {"id": "P392", "tag": "builtins", "c": "console.log(JSON.stringify({ d: undefined, e: [1, \"2\"] }));", "a": ["{\"e\":[1,\"2\"]}"], "e": "Object properties with undefined are removed, while array items stay in the output."}, {"id": "P393", "tag": "builtins", "c": "const parsed = JSON.parse('{\"n\": 3, \"list\": [1, 2]}');\nconsole.log(parsed.n + parsed.list.length);", "a": ["5"], "e": "JSON.parse turns the text into an object, so n plus the list length gives 5."}, {"id": "P394", "tag": "builtins", "c": "const m = new Map([[\"a\", 1], [\"b\", 2]]);\nm.delete(\"a\");\nm.set(\"a\", 3);\nconsole.log([...m.keys()].join(\"\"));", "a": ["ba"], "e": "Maps remember insertion order, and deleting then setting again puts the key at the end."}, {"id": "P395", "tag": "builtins", "c": "const s = new Set([3, 1, 3, 2]);\ns.delete(1);\nconsole.log([...s].join(\" \"), s.has(3));", "a": ["3 2 true"], "e": "A Set keeps the first insertion order of its values, and has checks membership."}, {"id": "P396", "tag": "builtins", "c": "const s = new Set([\"a\"]);\ns.add(\"a\").add(\"b\");\nconsole.log(s.size);", "a": ["2"], "e": "Adding an existing value does nothing, and add returns the set so calls can chain."}, {"id": "P397", "tag": "builtins", "c": "const m = new Map();\nm.set({}, \"one\");\nm.set({}, \"two\");\nconsole.log(m.size);", "a": ["2"], "e": "Two different object literals are two different keys, so the Map has two entries."}, {"id": "P398", "tag": "builtins", "c": "console.log([...\"héllo\"].length, \"abc\".at(-1));", "a": ["5 c"], "e": "Spread counts characters, and at with a negative index reads from the end."}, {"id": "P399", "tag": "builtins", "c": "console.log(Array.of(7).length, Array(7).length);", "a": ["1 7"], "e": "Array.of makes an array from its arguments, while a single number passed to Array sets the length."}, {"id": "P400", "tag": "builtins", "c": "console.log(Object.entries({ x: 1, y: 2 }).map(([k, v]) => k + v).join(\",\"));", "a": ["x1,y2"], "e": "entries gives key and value pairs, and destructuring names them in the map callback."}, {"id": "P401", "tag": "builtins", "c": "const o = Object.freeze({ inner: { n: 1 } });\no.inner.n = 2;\nconsole.log(o.inner.n, Object.isFrozen(o.inner));", "a": ["2 false"], "e": "freeze only locks the top-level properties, so the nested object can still change."}, {"id": "P402", "tag": "builtins", "c": "const arr = [1, 2, 3];\nconst result = arr.map((n, i, all) => all.length - i);\nconsole.log(result.join(\" \"));", "a": ["3 2 1"], "e": "Each map call receives the index and the whole array, so the callback gives 3, 2 and 1."}, {"id": "P403", "tag": "builtins", "c": "console.log([\"b\", \"a\", \"c\"].reverse().join(\"\"));", "a": ["cab"], "e": "reverse changes the array in place and returns it."}, {"id": "P404", "tag": "builtins", "c": "const a = [5, 1, 4];\nconst sorted = [...a].sort((x, y) => x - y);\nconsole.log(a.join(\"\"), sorted.join(\"\"));", "a": ["514 145"], "e": "Spreading into a new array before sorting keeps the original array unchanged."}, {"id": "P405", "tag": "builtins", "c": "console.log([\"a\", \"b\"].entries().next().value.join(\":\"));", "a": ["0:a"], "e": "entries yields [index, value] pairs, and the first one is 0 with a."}, {"id": "P406", "tag": "builtins", "c": "console.log(Object.fromEntries([[\"k\", 1], [\"j\", 2]]).j);", "a": ["2"], "e": "fromEntries builds an object from key and value pairs."}, {"id": "P407", "tag": "builtins", "c": "console.log(Math.round(1.5), Math.round(-1.5), Math.round(0.49));", "a": ["2 -1 0"], "e": "Halves round toward positive infinity, so -1.5 rounds to -1, and 0.49 rounds down."}, {"id": "P408", "tag": "builtins", "c": "console.log(Math.abs(-0) === 0, Math.sign(-3), Math.cbrt(27));", "a": ["true -1 3"], "e": "Math.abs of negative zero is zero, sign returns -1 for negatives, and cbrt gives the cube root."}, {"id": "P409", "tag": "builtins", "c": "console.log((1234.5).toLocaleString === undefined ? \"none\" : \"method\");", "a": ["method"], "e": "Number.prototype has a toLocaleString method, so the check takes the second branch."}, {"id": "P410", "tag": "builtins", "c": "console.log(\"abc\".charCodeAt(1), String.fromCharCode(72, 105));", "a": ["98 Hi"], "e": "charCodeAt returns the code of the character at an index, and fromCharCode builds text from codes."}, {"id": "P411", "tag": "builtins", "c": "console.log(\"Hello\".indexOf(\"l\"), \"Hello\".lastIndexOf(\"l\"), \"Hello\".search(\"z\"));", "a": ["2 3 -1"], "e": "indexOf and lastIndexOf find the first and last positions, and search returns -1 when there is no match."}, {"id": "P412", "tag": "builtins", "c": "console.log(\"one two\".split(\" \").reverse().join(\" \"));", "a": ["two one"], "e": "Splitting by spaces, reversing the pieces and joining them swaps the words."}, {"id": "P413", "tag": "builtins", "c": "console.log(\"aXbX\".split(\"X\").length);", "a": ["3"], "e": "A trailing separator leaves an empty last piece, so split gives three items."}, {"id": "P414", "tag": "builtins", "c": "console.log(\"abc\".localeCompare(\"abd\"), \"b\".localeCompare(\"a\"));", "a": ["-1 1"], "e": "localeCompare returns a negative number when the first text comes earlier, and a positive one when it comes later."}, {"id": "P415", "tag": "builtins", "c": "console.log(encodeURIComponent(\"a b&c\"), decodeURIComponent(\"%20\"));", "a": ["a%20b%26c  "], "e": "encodeURIComponent escapes spaces and ampersands, and decode turns %20 back into a space."}, {"id": "P416", "tag": "builtins", "c": "const date = new Date(0);\nconsole.log(date.getTime());", "a": ["0"], "e": "The epoch date has a timestamp of 0 milliseconds."}, {"id": "P417", "tag": "builtins", "c": "console.log(Number.parseFloat === parseFloat, Number.MAX_SAFE_INTEGER);", "a": ["true 9007199254740991"], "e": "Number.parseFloat is the same function as the global, and the largest safe integer is 2 to the 53rd minus 1."}, {"id": "P418", "tag": "builtins", "c": "const weak = new WeakSet();\nconst k = {};\nweak.add(k);\nconsole.log(weak.has(k), weak.has({}));", "a": ["true false"], "e": "A WeakSet checks membership by object identity, so a new empty object is not in it."}, {"id": "P419", "tag": "builtins", "c": "console.log(Object.getOwnPropertyNames(\"ab\").join(\",\"));", "a": ["0,1,length"], "e": "Strings expose their indexes and length as own properties."}, {"id": "P420", "tag": "builtins", "c": "const sym = Symbol(\"id\");\nconst o = { [sym]: 1, name: \"n\" };\nconsole.log(Object.keys(o).length, o[sym]);", "a": ["1 1"], "e": "Symbol keys are skipped by Object.keys, but they can still be read directly."}, {"id": "P421", "tag": "builtins", "c": "console.log([1, 2, 3].includes(\"2\"), [1, 2, 3].includes(2));", "a": ["false true"], "e": "includes uses strict comparison, so the string 2 is not found but the number is."}, {"id": "P422", "tag": "builtins", "c": "console.log([...\"ab\"].map((c, i) => c + i).join(\"\"));", "a": ["a0b1"], "e": "The map callback gets each character with its index, so the result is a0b1."}, {"id": "P423", "tag": "builtins", "c": "console.log([3, 2, 1].at(0), [3, 2, 1].at(-2));", "a": ["3 2"], "e": "at accepts negative indexes, so -2 is the second item from the end."}, {"id": "P424", "tag": "builtins", "c": "const arr = [1, 2, 3];\narr.push(4);\narr.unshift(0);\nconsole.log(arr.shift(), arr.pop(), arr.join(\"\"));", "a": ["0 4 123"], "e": "shift removes the first item, pop removes the last one, and the leftover items join into 1 2 3."}, {"id": "P425", "tag": "builtins", "c": "console.log([1, 2, 3].indexOf(3, -1), [1, 2, 3].lastIndexOf(1, -3));", "a": ["2 0"], "e": "Negative start positions count from the end, so the searches begin at the last item and the first item."}, {"id": "P426", "tag": "builtins", "c": "console.log([1, \"1\", true].map(x => typeof x).join(\" \"));", "a": ["number string boolean"], "e": "Each item keeps its own type, so the result lists number, string and boolean."}, {"id": "P427", "tag": "builtins", "c": "const people = [{ n: \"a\", age: 30 }, { n: \"b\", age: 20 }];\nconsole.log(people.sort((x, y) => x.age - y.age)[0].n);", "a": ["b"], "e": "Sorting by age puts the younger person first, so b is printed."}, {"id": "P428", "tag": "builtins", "c": "console.log(Array.isArray(Array.prototype), Array.prototype.length);", "a": ["true 0"], "e": "Array.prototype is itself an array with length 0."}, {"id": "P429", "tag": "builtins", "c": "const set = new Set([1, 2, 3]);\nconst evens = [...set].filter(n => n % 2 === 0);\nconsole.log(evens.join(\"\"), set.size);", "a": ["2 3"], "e": "Spreading a Set makes an array that can be filtered, and the Set itself is unchanged."}, {"id": "P430", "tag": "builtins", "c": "const counts = {};\nfor (const ch of \"banana\") counts[ch] = (counts[ch] || 0) + 1;\nconsole.log(counts.a, counts.n, counts.b);", "a": ["3 2 1"], "e": "The object counts each letter, so a appears 3 times, n twice and b once."}, {"id": "P431", "tag": "builtins", "c": "console.log(Object.getPrototypeOf([]) === Array.prototype);", "a": ["true"], "e": "An array's prototype is Array.prototype, so the comparison is true."}, {"id": "P432", "tag": "builtins", "c": "console.log([0, 1, 2].map(String).join(\"\"), [\"1\", \"2\", \"3\"].map(Number).reduce((a, b) => a + b));", "a": ["012 6"], "e": "Passing String and Number as callbacks converts each item, and the numbers add up to 6."}, {"id": "P433", "tag": "builtins", "c": "console.log([\"1\", \"2\", \"3\"].map(parseInt).join(\" \"));", "a": ["1 NaN NaN"], "e": "map passes the index as radix, so parseInt gets radix 1 for the second item, which gives NaN."}, {"id": "P434", "tag": "builtins", "c": "console.log(Array.from(\"héy\").join(\"-\"));", "a": ["h-é-y"], "e": "Array.from splits text into characters, and the result joins with dashes."}, {"id": "P435", "tag": "builtins", "c": "console.log(new Array(2, 3).join(\"+\"), new Array(\"4\").length);", "a": ["2+3 1"], "e": "With two arguments Array makes a two item array, and a single string makes a one item array."}, {"id": "P436", "tag": "builtins", "c": "console.log(Number.parseInt(\"08\"), Number(\"08\"));", "a": ["8 8"], "e": "Both read 08 as decimal, so both give 8."}, {"id": "P437", "tag": "builtins", "c": "const a = [1, 2, 3];\nconst [first, ...rest] = a;\nconsole.log(first, rest.join(\"\"));", "a": ["1 23"], "e": "Rest in destructuring collects the remaining items into a new array."}, {"id": "P438", "tag": "builtins", "c": "const { a: { b = 5 } = {} } = { a: {} };\nconsole.log(b);", "a": ["5"], "e": "The inner default applies because a.b is undefined, so b is 5."}, {"id": "P439", "tag": "builtins", "c": "console.log(Object.is(-0, 0), Object.is(NaN, 0 / 0));", "a": ["false true"], "e": "Object.is separates -0 from 0, and treats NaN as equal to NaN."}, {"id": "P440", "tag": "builtins", "c": "const list = [5, 3, 8];\nconsole.log(Math.max(...list) - Math.min(...list));", "a": ["5"], "e": "Spreading the array into Math.max and Math.min gives 8 and 3, so the difference is 5."}, {"id": "P441", "tag": "builtins", "c": "const text = \"a1b22c333\";\nconsole.log(text.match(/\\d+/g).join(\"|\"));", "a": ["1|22|333"], "e": "A global regex match returns every run of digits as separate strings."}, {"id": "P442", "tag": "builtins", "c": "console.log(\"abc\".replace(/b/, m => m.toUpperCase() + \"!\"));", "a": ["aB!c"], "e": "A replacement function receives the match and returns the new text."}, {"id": "P443", "tag": "builtins", "c": "console.log(\"x=1, y=2\".replace(/(\\w)=(\\d)/g, \"$2$1\"));", "a": ["1x, 2y"], "e": "The captured groups are swapped in the replacement, so each pair reads with the number first."}, {"id": "P444", "tag": "builtins", "c": "console.log(/a/i.test(\"CAT\"), /^c/.test(\"cat\"));", "a": ["true true"], "e": "The i flag ignores case, and the caret anchors the match to the start."}, {"id": "P445", "tag": "builtins", "c": "const re = /o/g;\nre.test(\"foo\"); re.test(\"foo\");\nconsole.log(re.lastIndex);", "a": ["3"], "e": "A global regex remembers where the last match ended, so the second test starts further along."}, {"id": "P446", "tag": "builtins", "c": "console.log(\"A-B\".toLowerCase().split(\"-\").join(\"\"));", "a": ["ab"], "e": "Lowercasing, splitting on the dash and joining gives ab."}, {"id": "P447", "tag": "builtins", "c": "console.log(Math.hypot(3, 4), Math.PI.toFixed(2));", "a": ["5 3.14"], "e": "The hypotenuse of a 3 and 4 triangle is 5, and PI rounded to two decimals is 3.14."}, {"id": "P448", "tag": "builtins", "c": "console.log(Array.prototype.slice.call(\"abc\").join(\"-\"));", "a": ["a-b-c"], "e": "slice works on any array-like value, so calling it on a string splits it into characters."}, {"id": "P449", "tag": "builtins", "c": "function f(){ return Array.prototype.join.call(arguments, \"+\"); }\nconsole.log(f(1, 2, 3));", "a": ["1+2+3"], "e": "arguments is array-like, so join works on it through call."}, {"id": "P450", "tag": "builtins", "c": "const sums = [[1, 2], [3, 4]].map(([a, b]) => a + b);\nconsole.log(sums.join(\" \"));", "a": ["3 7"], "e": "Each inner array is destructured in the callback, and the sums are 3 and 7."}, {"id": "P451", "tag": "builtins", "c": "console.log([...\"abc\"].entries().next().value.join(\"\"));", "a": ["0a"], "e": "The first entry is index 0 and character a, so joining gives 0a."}, {"id": "P452", "tag": "builtins", "c": "const o = { a: 1 };\nObject.defineProperty(o, \"hidden\", { value: 2, enumerable: false });\nconsole.log(Object.keys(o).join(\",\"), o.hidden);", "a": ["a 2"], "e": "A non-enumerable property is skipped by Object.keys but still readable."}, {"id": "P453", "tag": "builtins", "c": "console.log(Object.keys([4, 5]).join(\",\"), Object.values(\"hi\").join(\",\"));", "a": ["0,1 h,i"], "e": "Keys of an array are its indexes, and Object.values on a string gives its characters."}, {"id": "P454", "tag": "builtins", "c": "console.log(String(Object.create(null) instanceof Object));", "a": ["false"], "e": "An object made with a null prototype does not inherit from Object."}, {"id": "P455", "tag": "builtins", "c": "const today = [1, 2, 3].reduceRight((acc, n) => acc + n, \"\");\nconsole.log(today);", "a": ["321"], "e": "reduceRight goes from the last item to the first, so the joined text is 321."}, {"id": "P456", "tag": "builtins", "c": "console.log(Number.parseFloat(\"1.5e2\"), Number(\"   12   \"));", "a": ["150 12"], "e": "parseFloat reads exponent notation, and Number ignores surrounding spaces."}, {"id": "P457", "tag": "builtins", "c": "console.log(Object.entries([7, 8]).join(\"|\"));", "a": ["0,7|1,8"], "e": "Entries of an array are index and value pairs, which join as 0,7 and 1,8."}, {"id": "P458", "tag": "builtins", "c": "const cache = new Map();\nconst put = (k, v) => cache.set(k, v).size;\nconsole.log(put(\"a\", 1), put(\"a\", 2), put(\"b\", 3));", "a": ["1 1 2"], "e": "set returns the Map itself, so the size is 1, then still 1, then 2."}, {"id": "P459", "tag": "builtins", "c": "console.log([1, 2, 3, 4, 5].slice(-2).join(\" \"), [1, 2, 3].slice(5).length);", "a": ["4 5 0"], "e": "A negative slice starts from the end, and starting past the end gives an empty array."}, {"id": "P460", "tag": "builtins", "c": "const arr = [1, 2, 3];\nconst idx = arr.findLastIndex(n => n < 3);\nconsole.log(idx);", "a": ["1"], "e": "findLastIndex searches from the end and finds the value 2 at index 1."}, {"id": "P461", "tag": "builtins", "c": "console.log([5, 10, 1].map(n => n.toString().padStart(2, \"0\")).join(\" \"));", "a": ["05 10 01"], "e": "Each number is padded to two digits, so 5 becomes 05."}, {"id": "P462", "tag": "builtins", "c": "console.log(\"ab\".concat(\"cd\", 1, null));", "a": ["abcd1null"], "e": "concat joins the arguments as text, converting each one."}, {"id": "P463", "tag": "builtins", "c": "console.log(Number.MIN_VALUE > 0, Number.EPSILON > 0);", "a": ["true true"], "e": "Both are tiny positive numbers, so both comparisons are true."}, {"id": "P464", "tag": "builtins", "c": "const a = [1, 2, 3];\na[5] = 6;\nconsole.log(a.length, a.indexOf(undefined), a.includes(undefined));", "a": ["6 -1 true"], "e": "Assigning past the end leaves holes, so indexOf skips them while includes finds undefined."}, {"id": "P465", "tag": "builtins", "c": "console.log(Object.keys(\"ab\").join(\",\"), \"ab\".length);", "a": ["0,1 2"], "e": "A string's keys are its indexes, which are strings, and the length is 2."}, {"id": "P466", "tag": "builtins", "c": "const sorted = [\"b\", \"a\", \"C\"].sort();\nconsole.log(sorted.join(\"\"));", "a": ["Cab"], "e": "Default string sort puts uppercase letters before lowercase, so C comes first."}, {"id": "P467", "tag": "builtins", "c": "const a = [3, 1];\nconst b = a.sort();\nconsole.log(a === b, a.join(\"\"));", "a": ["true 13"], "e": "sort returns the same array it sorted, so both names point to the sorted array."}, {"id": "P468", "tag": "builtins", "c": "console.log(Array.from(new Map([[1, \"a\"]]).values()).join(\"\"));", "a": ["a"], "e": "Map values can be turned into an array with Array.from."}, {"id": "P469", "tag": "builtins", "c": "const json = JSON.stringify({ n: 1, s: \"x\" }, null, 0);\nconsole.log(json.length);", "a": ["15"], "e": "With no indentation the JSON is compact, which is 13 characters including the quotes and braces."}, {"id": "P470", "tag": "builtins", "c": "console.log(JSON.stringify(\"he said \\\"hi\\\"\"));", "a": ["\"he said \\\"hi\\\"\""], "e": "JSON strings escape inner double quotes with a backslash."}, {"id": "P471", "tag": "builtins", "c": "console.log(Object.keys(JSON.parse(\"[10, 20]\")).join(\",\"));", "a": ["0,1"], "e": "The keys of a parsed array are its indexes."}, {"id": "P472", "tag": "builtins", "c": "const x = [1, 2];\nconst y = [...x];\nx.push(3);\nconsole.log(y.length);", "a": ["2"], "e": "Spreading creates a new array, so pushing to x does not change y."}, {"id": "P473", "tag": "builtins", "c": "console.log(Array.prototype.includes.call(\"abc\", \"b\"));", "a": ["true"], "e": "Calling includes on a string treats its characters as an array-like list, so the answer is true."}, {"id": "P474", "tag": "builtins", "c": "const o = { a: 1, b: 2 };\nfor (const k in o) { o[k + k] = 0; }\nconsole.log(Object.keys(o).length);", "a": ["4"], "e": "Keys added during a for...in loop are not guaranteed to be visited, but the object still ends with four keys."}, {"id": "P475", "tag": "builtins", "c": "const nums = [1, 2, 3, 4];\nconst total = nums.filter(n => n > 1).map(n => n * n).reduce((a, b) => a + b, 0);\nconsole.log(total);", "a": ["29"], "e": "filter keeps 2, 3 and 4, map squares them to 4, 9 and 16, and reduce adds them to 29."}, {"id": "P476", "tag": "builtins", "c": "const p = [1, 2, 3].map((n) => { if (n > 1) return n; });\nconsole.log(p.length, p[0]);", "a": ["3 undefined"], "e": "A callback with no return gives undefined for that item, but map still keeps the slot."}, {"id": "P477", "tag": "builtins", "c": "console.log([1, 2, 3].every(n => n > 0), [1, 2, 3].some(n => n > 2));", "a": ["true true"], "e": "every needs all items to pass, and some needs one to pass, so both are true."}, {"id": "P478", "tag": "builtins", "c": "const words = [\"apple\", \"bob\", \"kayak\"];\nconsole.log(words.filter(w => w === [...w].reverse().join(\"\")).join(\",\"));", "a": ["bob,kayak"], "e": "The filter keeps words that read the same backward, which are bob and kayak."}, {"id": "P479", "tag": "builtins", "c": "console.log(typeof Object.entries, typeof Object.values(\"x\"));", "a": ["function object"], "e": "Object.entries is a function, and Object.values returns an array, which typeof reports as object."}, {"id": "P480", "tag": "builtins", "c": "console.log(String.raw`a\\nb`.length);", "a": ["4"], "e": "String.raw keeps the backslash and the n as two characters, so the length is 4."}, {"id": "P481", "tag": "mixed", "c": "let x = 1;\nfunction f(){ console.log(x); let x = 2; }\ntry { f(); } catch (e) { console.log(e.name); }", "a": ["ReferenceError"], "e": "Reading x before its let line in the same function throws ReferenceError."}, {"id": "P482", "tag": "mixed", "c": "const fns = [];\nfor (var i = 0; i < 2; i++) fns.push(() => i);\nsetTimeout(() => console.log(fns[0](), fns[1]()), 0);", "a": ["2 2"], "e": "var shares one i that is 2 when the timer runs, so both closures return 2."}, {"id": "P483", "tag": "mixed", "c": "console.log([] + {} === \"[object Object]\", typeof ([] + {}));", "a": ["true string"], "e": "The concatenation gives text, so the comparison is true and typeof is string."}, {"id": "P484", "tag": "mixed", "c": "Promise.resolve(1).then(v => { console.log(\"then\", v); return v + 1; });\nconsole.log(typeof Promise.resolve);", "a": ["function", "then 1"], "e": "The log about typeof runs first, then the then callback runs as a microtask."}, {"id": "P485", "tag": "mixed", "c": "const o = { n: 1, f() { return () => this.n; } };\nconst g = o.f();\no.n = 9;\nconsole.log(g());", "a": ["9"], "e": "The arrow function reads this.n when called, which is after n became 9."}, {"id": "P486", "tag": "mixed", "c": "console.log(0.1 + 0.2 > 0.3, [3, 20, 100].sort().join(\" \"));", "a": ["true 100 20 3"], "e": "Floating point makes the sum larger than 0.3, and the default sort compares text."}, {"id": "P487", "tag": "mixed", "c": "function f(a, b = a * 2){ return a + b; }\nconsole.log(f(3), f(3, 1));", "a": ["9 4"], "e": "A default can use an earlier parameter, so f(3) is 3 + 6 and f(3, 1) is 4."}, {"id": "P488", "tag": "mixed", "c": "const o = { valueOf(){ return 7; } };\nconsole.log(o > 6, o == 7, o === 7);", "a": ["true true false"], "e": "Comparisons and loose equality call valueOf, but strict equality does not convert."}, {"id": "P489", "tag": "mixed", "c": "setTimeout(() => console.log(\"timeout\"), 0);\n(async () => { await null; console.log(\"await\"); })();\nconsole.log(\"sync\");", "a": ["sync", "await", "timeout"], "e": "sync comes first, then the awaited continuation, and the timer last."}, {"id": "P490", "tag": "mixed", "c": "class A { static make(){ return new this(); } who(){ return \"A\"; } }\nclass B extends A { who(){ return \"B\"; } }\nconsole.log(B.make().who());", "a": ["B"], "e": "static make uses this, which is B when called on B, so it creates a B."}, {"id": "P491", "tag": "mixed", "c": "const arr = [1, 2, 3];\nconst out = arr.map((n) => n * 2).filter(n => n > 2).reduce((a, n) => a + n, 0);\nconsole.log(out);", "a": ["10"], "e": "The doubled values are 2, 4, 6, filter keeps 4 and 6, and their sum is 10."}, {"id": "P492", "tag": "mixed", "c": "console.log(((a, b) => a + b).length, (function(...r){}).length);", "a": ["2 0"], "e": "length counts parameters before the first default or rest parameter, so the first is 2 and the second is 0."}, {"id": "P493", "tag": "mixed", "c": "let n = 0;\nconst counter = { get next(){ return ++n; } };\nconsole.log(counter.next, counter.next, n);", "a": ["1 2 2"], "e": "Each read of the getter increments n, so the log shows 1, 2 and then 2."}, {"id": "P494", "tag": "mixed", "c": "const fn = function(){ return this; };\nconsole.log(fn.call(5) == 5, typeof fn.call(5));", "a": ["true object"], "e": "In sloppy mode a primitive this is wrapped in an object, so it compares equal to 5 but its type is object."}, {"id": "P495", "tag": "mixed", "c": "console.log(String(Symbol.iterator in []), 1 in [5, 6]);", "a": ["true true"], "e": "Arrays have the iterator method, and index 1 exists, so both checks are true."}, {"id": "P496", "tag": "mixed", "c": "const a = { x: 1 };\nconst b = a;\na.x = 2;\nb = { x: 3 };\nconsole.log(a.x);", "a": ["TypeError"], "e": "Assigning a new object to const b throws a TypeError before the log runs."}, {"id": "P497", "tag": "mixed", "c": "function outer(){\n  return [1, 2, 3].map(function(n){ return this.k + n; }, { k: 10 });\n}\nconsole.log(outer().join(\" \"));", "a": ["11 12 13"], "e": "The second argument to map sets this, so each item gets 10 added."}, {"id": "P498", "tag": "mixed", "c": "label: for (let i = 0; i < 3; i++) {\n  for (let j = 0; j < 3; j++) {\n    if (j === 1) continue label;\n    console.log(i, j);\n  }\n}", "a": ["0 0", "1 0", "2 0"], "e": "continue label jumps to the next pass of the outer loop, so only j = 0 logs for each i."}, {"id": "P499", "tag": "mixed", "c": "console.log([...\"12\"].map(Number).reduce((a, b) => a * 10 + b));", "a": ["12"], "e": "Each step multiplies the running total by 10 and adds the next digit, giving 12."}, {"id": "P500", "tag": "mixed", "c": "const p = new Promise(r => r(1));\nconst q = p.then(v => v * 2).then(v => { throw v; }).catch(v => v + 1);\nq.then(v => console.log(\"result\", v));", "a": ["result 3"], "e": "1 becomes 2, the throw of 2 is caught and turned into 3, and the final value is 3."}];
const PRO_START = PROBLEMS.length;
PROBLEMS.push(...PRO);
const PRO_BASE = 100; // Pro level numbers start here
const PRO_NAMES = ["Closures & scope 1", "Closures & scope 2", "Closures & scope 3", "Closures & scope 4", "Closures & scope 5", "Closures & scope 6", "Closures & scope 7", "Closures & scope 8", "Closures & scope 9", "Closures & scope 10", "Closures & scope 11", "Closures & scope 12", "Async & event loop 1", "Async & event loop 2", "Async & event loop 3", "Async & event loop 4", "Async & event loop 5", "Async & event loop 6", "Async & event loop 7", "Async & event loop 8", "Async & event loop 9", "Async & event loop 10", "Async & event loop 11", "Async & event loop 12", "Coercion & gotchas 1", "Coercion & gotchas 2", "Coercion & gotchas 3", "Coercion & gotchas 4", "Coercion & gotchas 5", "Coercion & gotchas 6", "Coercion & gotchas 7", "Coercion & gotchas 8", "Coercion & gotchas 9", "Coercion & gotchas 10", "Coercion & gotchas 11", "Coercion & gotchas 12", "Arrays & built-ins 1", "Arrays & built-ins 2", "Arrays & built-ins 3", "Arrays & built-ins 4", "Arrays & built-ins 5", "Arrays & built-ins 6", "Arrays & built-ins 7", "Arrays & built-ins 8", "Arrays & built-ins 9", "Arrays & built-ins 10", "Arrays & built-ins 11", "Arrays & built-ins 12", "Mixed 1", "Mixed 2"];


/* ---------- helpers ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
const norm = s => String(s).toLowerCase().replace(/\s+/g, "");
const TOK = /("[^"]*"|'[^']*'|\b(?:var|let|const|function|return|if|else|debugger|null|undefined|true|false|typeof|new|class)\b|\b\d+\b|\bconsole\b|\blog\b)/g;
const KWS = /^(var|let|const|function|return|if|else|debugger|null|undefined|true|false|typeof|new|class)$/;
function hl(line){
  let out = "", last = 0;
  line.replace(TOK, (m, _g, off) => {
    out += esc(line.slice(last, off));
    const cls = (m[0] === '"' || m[0] === "'") ? "s" : /^\d+$/.test(m) ? "n" : KWS.test(m) ? "k" : "f";
    out += `<span class="${cls}">${esc(m)}</span>`;
    last = off + m.length;
    return m;
  });
  out += esc(line.slice(last));
  return out || "&nbsp;";
}

/* ---------- storage ---------- */
let store = (() => {
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.players) return s; } catch (e) {}
  return { current: "", players: {} };
})();
function saveStore(){ try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} queueSync(); }
function me(){
  if (view.race) return view.race.profiles[view.race.turn];
  if (!store.current) return { solved: {}, revealed: {} };
  if (!store.players[store.current]) store.players[store.current] = { solved: {}, revealed: {} };
  return store.players[store.current];
}
function levelIds(li){
  if (li >= PRO_BASE) { const s = PRO_START + (li - PRO_BASE) * PER; return PROBLEMS.slice(s, s + PER); }
  return PROBLEMS.slice(li * PER, li * PER + PER);
}
function levelStats(p, li){
  const qs = levelIds(li);
  const solved = qs.filter(q => p.solved[q.id]).length;
  return { solved, stars: solved >= 10 ? 3 : solved >= 8 ? 2 : solved >= PASS ? 1 : 0, passed: solved >= PASS };
}
function unlocked(p, li){
  if (li === PRO_BASE) return levelStats(p, 9).passed; // Pro opens after Final Boss
  if (li > PRO_BASE) return levelStats(p, li - 1).passed;
  return li === 0 || levelStats(p, li - 1).passed;
}
function totalPoints(p){ return Object.values(p.solved).reduce((s, v) => s + v.pts, 0); }
function totalStars(p){ let s = 0; for (let i = 0; i < 10; i++) s += levelStats(p, i).stars; return s; }
function levelsCleared(p){ let s = 0; for (let i = 0; i < 10; i++) if (levelStats(p, i).passed) s++; return s; }
const starsHTML = n => [1,2,3].map(i => `<span class="${i <= n ? "on" : ""}">${i <= n ? "★" : "☆"}</span>`).join("");

/* ---------- screens ---------- */
function show(id){
  stopTimer();
  if (id !== "play") view.explain = false;
  if (miniTimer) { clearInterval(miniTimer); miniTimer = null; }
  $("#miniPill").hidden = true;
  if (id === "home") view.race = null;
  ["home","play","board","interview"].forEach(s => { $("#" + s).hidden = s !== id; });
  const scr = $("#" + id);
  if (scr) { scr.classList.remove("screen-in"); void scr.offsetWidth; scr.classList.add("screen-in"); }
  $("#result").hidden = true;
  window.scrollTo({ top: 0, behavior: "auto" });
}
function countTo(el, to){
  const from = Number(el.textContent) || 0;
  if (from === to || noMotion()) { el.textContent = to; return; }
  const start = performance.now(), dur = 600;
  const step = now => {
    const t = Math.min(1, (now - start) / dur), eased = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.round(from + (to - from) * eased);
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
function toast(msg){
  const t = document.createElement("div");
  t.className = "toast"; t.textContent = msg; document.body.appendChild(t);
  setTimeout(() => { t.classList.add("out"); setTimeout(() => t.remove(), 300); }, 1900);
}

/* ---------- home ---------- */
function renderHome(){
  const p = me();
  renderExtras(p);
  const hasName = !!store.current;
  $("#nameBox").hidden = hasName;
  $("#whoBox").hidden = !hasName;
  $("#who").textContent = store.current;
  countTo($("#sPts"), totalPoints(p));
  $("#sStars").textContent = totalStars(p);
  $("#sLevels").textContent = levelsCleared(p) + " / 10";
  renderProMap(p, hasName);
  renderLevelPath(p);
  renderTopicBars(p);
  renderCalendar();
  $("#map").innerHTML = LEVEL_NAMES.map((name, li) => {
    const st = levelStats(p, li);
    const locked = !unlocked(p, li);
    return `<button class="tile ${locked ? "locked" : ""}" data-li="${li}" ${locked || !hasName ? "disabled" : ""} style="animation-delay:${li * 55}ms">
      <span class="tnum">${li + 1}</span>
      <span class="tname">${esc(name)}</span>
      <span class="stars">${starsHTML(st.stars)}</span>
      <span class="tsub">${locked ? "Locked. Clear level " + li + " first" : st.solved + " / 10 solved"}</span>
    </button>`;
  }).join("");
}

function shuffle(arr){
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ---------- play ---------- */
let view = { level: 0, index: 0, tries: 0, hint: false };
function currentQ(){ return view.qs[view.index]; }

function startLevel(li, idx){
  view.level = li;
  view.qs = shuffle(levelIds(li));
  const p = me();
  if (idx === undefined) {
    const qs = view.qs;
    const firstOpen = qs.findIndex(q => !p.solved[q.id]);
    idx = firstOpen === -1 ? 0 : firstOpen;
  }
  view.index = idx; view.tries = 0; view.hint = false; view.wrong = 0;
  show("play");
  renderQuestion();
}

function renderQuestion(){
  const li = view.level, q = currentQ(), p = me();
  const solved = !!p.solved[q.id], rev = !!p.revealed[q.id], done = solved || rev;
  $("#lvlTitle").textContent = li >= PRO_BASE ? "JavaScript Pro · " + PRO_NAMES[li - PRO_BASE] : li < 10 ? `Level ${li + 1} · ${LEVEL_NAMES[li]}` : (li === 10 ? "Daily challenge" : li === 12 ? "Race mode" : li === 13 ? "Review mistakes" : li === 14 ? "Topic practice" : li === 15 ? "Timed test" : li === 16 ? "Missed questions" : "Custom set");
  $("#qmeta").textContent = view.race ? `Race · ${view.race.names[view.race.turn]}'s turn · ${view.race.names[0]} ${totalPoints(view.race.profiles[0])} / ${view.race.names[1]} ${totalPoints(view.race.profiles[1])}` : `Question ${view.index + 1} of ${view.qs.length}`;
  $("#score").textContent = totalPoints(p);
  refreshTop();
  $("#qmeta").textContent += " · " + diffOf(q);
  $("#code").innerHTML = q.c.split("\n").map((l, i) => `<div class="ln" style="--i:${i}">${hl(l)}</div>`).join("");
  $("#inputs").innerHTML = q.a.map((ans, i) => `
    <label class="inrow">
      <span>${q.a.length > 1 ? "Line " + (i + 1) : "Output"}</span>
      <input class="ans" name="ans${i}" ${done ? "disabled" : ""} value="${done ? esc(ans) : ""}" placeholder="Type the printed value" spellcheck="false" autocomplete="off">
    </label>`).join("");
  const fb = $("#fb");
  fb.className = "fb"; fb.textContent = solved ? "Solved. Review the explanation, then continue." : rev ? "Answer revealed. No points for this question." : "";
  $("#expl").hidden = !done;
  if (done) showExpl(q);
  $("#actBtn").textContent = done ? "Next →" : "Check answer";
  $("#hintBtn").hidden = modeOf() === "hard";
  view.hintLevel = 0;
  $("#hintBtn").textContent = "Hint (0/3)";
  $("#hintBtn").disabled = done;
  $("#actBtn").disabled = false;
  if (done || view.explain) { stopTimer(); view.timedOut = false; $("#timer").textContent = "—"; } else startTimer();
  updateReveal(done);
  $("#src").value = q.c;
  if (canEval) $("#console").textContent = "";
  const card = $("#qcard");
  card.classList.remove("enter", "shake", "win"); void card.offsetWidth; card.classList.add("enter");
  if (!done) { const first = document.querySelector(".ans"); if (first) first.focus(); }
  if (view.explain) renderExplainOptions(q, done);
  else { ["actBtn", "timeBtn", "skipBtn", "revealBtn"].forEach(id => $("#" + id).hidden = false); }
}

function showExpl(q){
  typewrite($("#explText"), q.e);
  const steps = TRACES[q.base || q.id] || [];
  $("#trace").innerHTML = steps.length ? steps.map(s => `<li>${esc(s)}</li>`).join("") : "<li>Step-by-step trace is not available for this question.</li>";
  $("#explOut").innerHTML = q.a.map(a => `<code>${esc(a === "" ? "(blank line)" : a)}</code>`).join("");
  const ex = $("#expl");
  ex.hidden = false;
  ex.style.animation = "none"; void ex.offsetWidth; ex.style.animation = "";
}

function feedback(msg, cls){
  const fb = $("#fb"); fb.className = "fb " + cls; fb.textContent = msg;
}

$("#answerForm").addEventListener("submit", e => {
  e.preventDefault();
  const q = currentQ(), p = me();
  if (p.solved[q.id] || p.revealed[q.id]) return nextQuestion();
  const inputs = [...document.querySelectorAll(".ans")];
  const user = inputs.map(i => i.value);
  view.tries++;
  const ok = user.length === q.a.length && q.a.every((x, i) => norm(x) === norm(user[i]));
  const card = $("#qcard");
  if (ok) {
    const base = view.tries === 1 ? 10 : view.tries === 2 ? 6 : 3;
    const bonus = (Date.now() - view.start) <= qtime() * 500 ? 3 : 0;
    p.streak = (p.streak || 0) + 1; p.best = Math.max(p.best || 0, p.streak);
    if ([3, 5, 10].includes(p.streak)) SFX.streak();
    const streakBonus = Math.min(p.streak - 1, 5) * 2;
    const pts = (view.hint ? Math.min(base, 5) : base) + bonus + streakBonus;
    stopTimer();
    if (!store.current) return;
    p.solved[q.id] = { pts, tries: view.tries };
    saveStore();
    checkBadges();
    inputs.forEach((el, i) => { el.disabled = true; el.classList.add("ok"); el.value = q.a[i]; });
    feedback(`Correct! +${pts} points`, "ok");
    beep("ok");
    confetti(30, TOPIC_SHAPE[q.tag] || "rect");
    $("#actBtn").textContent = "Next →";
    $("#hintBtn").disabled = true; $("#revealBtn").disabled = true;
    card.classList.remove("win"); void card.offsetWidth; card.classList.add("win");
    showExpl(q);
    $("#score").textContent = totalPoints(p);
    refreshTop();
  } else {
    inputs.forEach(el => el.classList.add("no"));
    setTimeout(() => inputs.forEach(el => el.classList.remove("no")), 900);
    card.classList.remove("shake"); void card.offsetWidth; card.classList.add("shake");
    view.wrong = (view.wrong || 0) + 1;
    p.missed = p.missed || {}; p.missed[q.id] = (p.missed[q.id] || 0) + 1;
    p.streak = 0; saveStore();
    beep("bad");
    refreshTop();
    updateReveal(false);
    feedback(`Not quite. Check spacing, order and capital letters. Attempt ${view.tries}.`, "bad");
  }
});

$("#hintBtn").addEventListener("click", () => {
  const q = currentQ();
  view.hint = true; view.hintLevel = (view.hintLevel || 0) + 1;
  const n = view.hintLevel;
  document.querySelectorAll(".ans").forEach((el, i) => {
    const s = q.a[i];
    el.placeholder = n === 1 ? "" : n === 2 ? (s === "" ? "(blank)" : s[0] + "…") : (s === "" ? "(blank)" : s.slice(0, 2) + "…");
  });
  const clue = conceptHint(q);
  feedback(n === 1 ? (clue ? `Hint 1: ${clue} The output has ${q.a.length} line${q.a.length > 1 ? "s" : ""}.` : `Hint 1: the output has ${q.a.length} line${q.a.length > 1 ? "s" : ""}.`) : n === 2 ? "Hint 2: each line starts with the character shown." : "Hint 3: each line starts with the first two characters shown. This is the last hint.", "muted");
  $("#hintBtn").disabled = n >= 3;
  SFX.hint();
  $("#hintBtn").textContent = n >= 3 ? "No hints left" : `Hint (${n}/3)`;
});

$("#revealBtn").addEventListener("click", () => {
  const q = currentQ(), p = me();
  stopTimer();
  p.revealed[q.id] = true; p.streak = 0; saveStore();
  refreshTop();
  document.querySelectorAll(".ans").forEach((el, i) => { el.disabled = true; el.value = q.a[i]; el.classList.add("ok"); });
  $("#actBtn").textContent = "Next →";
  $("#hintBtn").disabled = true; $("#revealBtn").disabled = true;
  feedback("Answer revealed. No points for this question.", "muted");
  showExpl(q);
});

function nextQuestion(){
  if (view.race) view.race.turn ^= 1;
  if (view.index < view.qs.length - 1) {
    view.index++; view.tries = 0; view.hint = false; view.wrong = 0;
    renderQuestion();
  } else {
    finishLevel();
  }
}
$("#answerForm").addEventListener("click", e => {
  const btn = e.target.closest("#actBtn");
  if (btn && btn.textContent.trim() === "Next →") { e.preventDefault(); nextQuestion(); }
});

/* ---------- level result ---------- */
function finishLevel(){
  const li = view.level, p = me();
  if (view.explain) { view.explain = false; show("home"); renderHome(); toast("Explain-it round finished"); return; }
  if (li >= 10 && li < PRO_BASE) return finishPractice(li, p);
  const st = levelStats(p, li);
  const pts = levelIds(li).reduce((s, q) => s + (p.solved[q.id] ? p.solved[q.id].pts : 0), 0);
  $("#resKicker").textContent = `${li >= PRO_BASE ? "Pro " + (li - PRO_BASE + 1) : "Level " + (li + 1)} · ${st.solved} of 10 solved`;
  $("#resStars").innerHTML = [1,2,3].map(i => `<span class="star ${i <= st.stars ? "on" : ""}">★</span>`).join("");
  $("#resTitle").textContent = st.passed ? (st.stars === 3 ? "Perfect clear!" : "Level cleared!") : "Almost there";
  $("#resText").textContent = st.passed
    ? `You earned ${pts} points this level. ${li < 9 || (li >= PRO_BASE && li < PRO_BASE + 49) ? "The next level is unlocked." : "You finished every level."}`
    : `You need ${PASS} solved to unlock the next level. You have ${st.solved}. Replay to improve your score.`;
  const nextBtn = $("#resNext");
  nextBtn.hidden = !(st.passed && (li < 9 || (li >= PRO_BASE && li < PRO_BASE + 49)));
  nextBtn.onclick = () => { $("#result").hidden = true; startLevel(li + 1); };
  $("#resReplay").onclick = () => { $("#result").hidden = true; startLevel(li, 0); };
  $("#resMap").onclick = () => { show("home"); renderHome(); };
  $("#resReview").hidden = levelIds(li).every(q => p.solved[q.id]);
  $("#resReview").textContent = "Review " + levelIds(li).filter(q => !p.solved[q.id]).length + " missed";
  $("#resReview").onclick = () => { $("#result").hidden = true; startReview(li); };
  renderWrongList(li, p);
  $("#result").hidden = false;
  if (st.passed) { confetti(); jingle(); } else SFX.fail();
}

function renderWrongList(li, p){
  const box = $("#wrongList");
  const missed = levelIds(li).filter(q => !p.solved[q.id]);
  if (!missed.length) { box.hidden = true; box.innerHTML = ""; return; }
  box.hidden = false;
  box.innerHTML = `<div class="eyebrow" style="margin-top:12px">Wrong-answer review · ${missed.length}</div>` +
    missed.slice(0, 10).map(q => `<details class="wrong"><summary>${esc(q.c.split("\n")[0])}…</summary>
      <pre class="code">${esc(q.c)}</pre><p><b>Expected:</b> ${q.a.map(a => esc(a === "" ? "(blank line)" : a)).join(" / ")}</p><p>${esc(q.e)}</p></details>`).join("") +
    (missed.length > 10 ? `<p class="tsub">Showing 10 of ${missed.length}. Use Review mistakes for the rest.</p>` : "");
}

/* ---------- extras: achievements, typewriter, jingle, podium, tour ---------- */
function achievement(name, delay = 0){
  setTimeout(() => {
    const el = document.createElement("div");
    el.className = "achv";
    el.innerHTML = `<span class="achv-ic">★</span><div><div class="eyebrow">Achievement unlocked</div><b>${esc(name)}</b></div>`;
    document.body.appendChild(el);
    SFX.achv(); confetti(60);
    setTimeout(() => { el.classList.add("out"); setTimeout(() => el.remove(), 400); }, 2600);
  }, delay);
}
function checkBadges(){
  if (!store.current) return;
  recordDay();
  const key = "jsquest-badges-" + store.current;
  let seen = [];
  try { seen = JSON.parse(localStorage.getItem(key) || "[]"); } catch (e) {}
  const p = me();
  let n = 0;
  BADGES.forEach(b => {
    if (b.ok(p) && !seen.includes(b.name)) { seen.push(b.name); achievement(b.name, n++ * 3000); }
  });
  if (n) { try { localStorage.setItem(key, JSON.stringify(seen)); } catch (e) {} }
}
let typeTimer = null;
function typewrite(el, text){
  clearInterval(typeTimer);
  el.textContent = "";
  if (noMotion()) { el.textContent = text; return; }
  let i = 0;
  typeTimer = setInterval(() => {
    i += 2;
    el.textContent = text.slice(0, i);
    if (i >= text.length) { el.textContent = text; clearInterval(typeTimer); }
  }, 18);
}
function jingle(){
  if (!soundOn) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    [523, 659, 784, 1047].forEach((f, i) => {
      const t = audioCtx.currentTime + i * 0.11, o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = "triangle"; o.frequency.value = f;
      g.gain.setValueAtTime(.0001, t);
      g.gain.exponentialRampToValueAtTime(.16, t + .02);
      g.gain.exponentialRampToValueAtTime(.0001, t + .3);
      o.connect(g); g.connect(outNode());
      o.start(t); o.stop(t + .32);
    });
  } catch (e) {}
}
function renderPodium(on){
  const el = $("#podium");
  const rows = on ? Object.keys(store.players)
    .map(name => ({ name, pts: totalPoints(store.players[name]) }))
    .filter(r => r.pts > 0).sort((a, b) => b.pts - a.pts || a.name.localeCompare(b.name)).slice(0, 3) : [];
  el.hidden = rows.length === 0;
  if (!rows.length) { el.innerHTML = ""; return; }
  const heights = ["150px", "115px", "90px"], medals = ["🥇", "🥈", "🥉"];
  el.innerHTML = [1, 0, 2].filter(i => rows[i]).map(i => `<div class="pod pod${i + 1}">
      <div class="pod-name">${medals[i]} ${esc(rows[i].name)}</div>
      <div class="pod-bar" style="height:${heights[i]}"><b>${rows[i].pts}</b></div>
    </div>`).join("");
}
const TOUR = [
  { t: "Pick a level", d: "Levels unlock in order. Clear 6 of 10 questions to open the next one." },
  { t: "Predict the output", d: "Type what the console prints, one line per box. Hints and the +30s token help when you are stuck." },
  { t: "Learn from the explanation", d: "After each answer you get a short explanation and a step-by-step trace. Read it before moving on." }
];
let tourI = 0;
function tourDone(){ try { return !!localStorage.getItem("jsquest-tour"); } catch (e) { return true; } }
function tourRender(){
  const s = TOUR[tourI];
  $("#tourT").textContent = s.t;
  $("#tourD").textContent = s.d;
  $("#tourDots").innerHTML = TOUR.map((_, i) => `<i class="${i === tourI ? "on" : ""}"></i>`).join("");
  $("#tourNext").textContent = tourI === TOUR.length - 1 ? "Done" : "Next →";
}
function startTour(){ tourI = 0; tourRender(); $("#tour").hidden = false; }
function endTour(){ $("#tour").hidden = true; try { localStorage.setItem("jsquest-tour", "done"); } catch (e) {} }
$("#tourNext").addEventListener("click", () => { if (tourI >= TOUR.length - 1) endTour(); else { tourI++; tourRender(); } });
$("#tourSkip").addEventListener("click", endTour);

/* ---------- confetti ---------- */
function confetti(n = 140, shape = "rect"){
  if (noMotion()) return;
  const c = document.getElementById("fx"), x = c.getContext("2d");
  c.width = innerWidth; c.height = innerHeight;
  const colors = ["#8b5cf6","#22d3ee","#fbbf24","#34d399","#fb7185"];
  const parts = Array.from({ length: n }, () => ({
    x: innerWidth / 2 + (Math.random() - .5) * 220, y: innerHeight * .35,
    vx: (Math.random() - .5) * 12, vy: -Math.random() * 12 - 4, g: .35,
    s: Math.random() * 6 + 4, r: Math.random() * 6, vr: (Math.random() - .5) * .3,
    c: colors[Math.floor(Math.random() * colors.length)]
  }));
  let f = 0;
  (function tick(){
    x.clearRect(0, 0, c.width, c.height);
    parts.forEach(p => {
      p.vy += p.g; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c;
      drawShape(x, p, shape); x.restore();
    });
    f++;
    if (f < 200) requestAnimationFrame(tick); else x.clearRect(0, 0, c.width, c.height);
  })();
}

/* ---------- ranking ---------- */
function renderBoard(){
  renderPodium(true);
  const rows = Object.keys(store.players).map(name => {
    const p = store.players[name];
    return { name, pts: totalPoints(p), stars: totalStars(p), levels: levelsCleared(p) };
  }).sort((a, b) => b.pts - a.pts || b.stars - a.stars || a.name.localeCompare(b.name));
  $("#rows").innerHTML = rows.length
    ? rows.map((r, i) => `<tr class="${r.name === store.current ? "me" : ""}" style="animation-delay:${i * 60}ms">
        <td class="rank">#${i + 1}</td><td>${esc(r.name)}</td>
        <td>${r.stars} ★</td>
        <td>${r.levels} / 10</td><td><b>${r.pts}</b></td></tr>`).join("")
    : `<tr><td colspan="5" class="empty">No players yet. Enter a name on the home screen to start.</td></tr>`;
}

/* ---------- reveal gate ---------- */
function updateReveal(done){
  const b = $("#revealBtn"), ready = (view.wrong || 0) >= 5 || !!view.timedOut;
  b.disabled = done || !ready;
  b.textContent = (done || ready) ? "Reveal answer" : `Reveal after 5 wrong tries (${view.wrong || 0}/5)`;
}

/* ---------- practice compiler ---------- */
let canEval = true;
try { new Function("return 1")(); } catch (e) { canEval = false; }
const LOOP_RE = /while\s*\(\s*(true|1)\s*\)|for\s*\(\s*;\s*;\s*\)/;
const fmtVal = (v, inArr) => {
  if (Array.isArray(v)) return "[ " + v.map(x => fmtVal(x, true)).join(", ") + " ]";
  if (v !== null && typeof v === "object") return "{ " + Object.keys(v).map(k => k + ": " + fmtVal(v[k], true)).join(", ") + " }";
  if (typeof v === "string") return inArr ? "'" + v + "'" : v;
  if (typeof v === "function") return "[Function]";
  return String(v);
};
function runSource(src){
  const lines = [], timers = [];
  const fakeConsole = { log: (...a) => lines.push(a.map(x => fmtVal(x, false)).join(" ")) };
  fakeConsole.error = fakeConsole.warn = fakeConsole.info = fakeConsole.log;
  const fakeTimeout = (fn, ms) => { timers.push({ fn, ms: Number(ms) || 0, i: timers.length }); };
  try {
    new Function("console", "setTimeout", src)(fakeConsole, fakeTimeout);
    timers.sort((a, b) => a.ms - b.ms || a.i - b.i).forEach(t => {
      try { t.fn(); } catch (e) { lines.push(`${e.name}: ${e.message}`); }
    });
  } catch (e) {
    lines.push(`${e.name}: ${e.message}`);
  }
  return lines;
}
async function runPractice(){
  const out = $("#console");
  const src = $("#src").value;
  if (LOOP_RE.test(src)) { out.className = "err"; out.textContent = "Blocked: endless loops would freeze this page. Remove the loop condition and run again."; return; }
  const lines = await runSourceAsync(src);
  const hasErr = lines.some(l => /^\w*Error: /.test(l));
  out.className = hasErr ? "err" : "";
  out.textContent = lines.length ? lines.join("\n") : "(no output)";
}
if (canEval) {
  $("#runCode").addEventListener("click", runPractice);
  $("#src").addEventListener("keydown", e => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); runPractice(); }
    if (e.key === "Tab") {
      e.preventDefault();
      const t = e.target, s = t.selectionStart;
      t.value = t.value.slice(0, s) + "  " + t.value.slice(t.selectionEnd);
      t.selectionStart = t.selectionEnd = s + 2;
    }
  });
} else {
  $("#runCode").disabled = true;
  $("#checkCode").disabled = true;
  $("#console").textContent = "The practice compiler is blocked in this viewer. You can still answer the questions above.";
}
$("#resetCode").addEventListener("click", () => { $("#src").value = currentQ().c; });
$("#checkCode").addEventListener("click", checkWithCompiler);

/* ---------- timer, sound, theme, compiler check ---------- */
function qtime(){ return modeOf() === "hard" ? 30 : 90; }
let timerId = null;
function stopTimer(){ if (timerId) clearInterval(timerId); timerId = null; }
function startTimer(){
  stopTimer();
  view.start = Date.now(); view.timedOut = false; view.timeUsed = false;
  const el = $("#timer");
  let lastLeft = -1;
  const tick = () => {
    const left = Math.max(0, qtime() - Math.floor((Date.now() - view.start) / 1000));
    if (left <= 5 && left > 0 && left !== lastLeft) { lastLeft = left; SFX.tick(); }
    el.textContent = left + "s";
    el.style.setProperty("--p", left / qtime());
    el.classList.toggle("warn", left <= 10);
    if (left <= 0) { stopTimer(); timeUp(); }
  };
  tick();
  timerId = setInterval(tick, 250);
  refreshTop();
}
function timeUp(){
  view.timedOut = true;
  me().streak = 0;
  refreshTop();
  document.querySelectorAll(".ans").forEach(el => { el.disabled = true; });
  $("#hintBtn").disabled = true;
  const act = $("#actBtn");
  act.textContent = "Next →"; act.disabled = false;
  updateReveal(false);
  feedback("Time is up. This question counts as unsolved. Reveal the answer or move on.", "bad");
  beep("bad");
}

let soundOn = (() => { try { return localStorage.getItem("jsquest-sound") !== "off"; } catch (e) { return true; } })();
let audioCtx = null;
let masterGain = null;
function volumeLevel(){
  try { const v = Number(localStorage.getItem("jsquest-volume")); return Number.isFinite(v) && localStorage.getItem("jsquest-volume") !== null ? v : 100; } catch (e) { return 100; }
}
function outNode(){
  audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
  if (!masterGain) { masterGain = audioCtx.createGain(); masterGain.connect(audioCtx.destination); }
  masterGain.gain.value = Math.max(0, Math.min(100, volumeLevel())) / 100;
  return masterGain;
}
function syncVolume(){
  const v = volumeLevel();
  $("#volume").value = v;
  $("#volumeLabel").textContent = v === 0 ? "Muted" : v + "%";
}
$("#volume").addEventListener("input", e => {
  try { localStorage.setItem("jsquest-volume", e.target.value); } catch (err) {}
  syncVolume();
  if (soundOn) { outNode(); beep("ok"); }
});
function tone(freqs, type, dur, vol){
  if (!soundOn) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const t0 = audioCtx.currentTime;
    freqs.forEach((f, i) => {
      const t = t0 + i * dur, o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + .01);
      g.gain.exponentialRampToValueAtTime(.0001, t + dur);
      o.connect(g); g.connect(outNode());
      o.start(t); o.stop(t + dur + .02);
    });
  } catch (e) {}
}
const SFX = {
  tick:   () => tone([1200], "square", .03, .05),
  hint:   () => tone([440, 554], "sine", .09, .12),
  streak: () => tone([660, 880, 1100], "triangle", .07, .14),
  fail:   () => tone([392, 294, 220], "sawtooth", .12, .08),
  nav:    () => tone([900], "sine", .02, .05),
  achv:   () => tone([659, 784, 988, 1319], "triangle", .08, .14)
};
function beep(kind){
  if (!soundOn) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const t = audioCtx.currentTime, o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = kind === "ok" ? "triangle" : "sawtooth";
    o.frequency.setValueAtTime(kind === "ok" ? 660 : 180, t);
    if (kind === "ok") o.frequency.setValueAtTime(880, t + .12);
    g.gain.setValueAtTime(.0001, t);
    g.gain.exponentialRampToValueAtTime(.18, t + .02);
    g.gain.exponentialRampToValueAtTime(.0001, t + .35);
    o.connect(g); g.connect(outNode());
    o.start(t); o.stop(t + .4);
  } catch (e) {}
}
function syncSoundBtn(){ syncVolume(); $("#soundBtn").textContent = "Sound: " + (soundOn ? "on" : "off"); }
$("#soundBtn").addEventListener("click", () => {
  soundOn = !soundOn;
  try { localStorage.setItem("jsquest-sound", soundOn ? "on" : "off"); } catch (e) {}
  syncSoundBtn(); beep("ok");
});

const THEMES = ["dark", "light", "retro", "neon", "contrast"];
let theme = (() => { try { return localStorage.getItem("jsquest-theme") || "dark"; } catch (e) { return "dark"; } })();
function applyTheme(){
  document.documentElement.setAttribute("data-theme", theme);
  $("#themeBtn").textContent = "Theme: " + theme;
}
$("#themeBtn").addEventListener("click", () => {
  theme = THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length];
  try { localStorage.setItem("jsquest-theme", theme); } catch (e) {}
  applyTheme();
});

async function checkWithCompiler(){
  const q = currentQ(), p = me();
  if (p.solved[q.id] || p.revealed[q.id] || view.timedOut) return;
  const out = $("#console");
  const src = $("#src").value;
  if (LOOP_RE.test(src)) { out.className = "err"; out.textContent = "Blocked: endless loops would freeze this page."; return; }
  const raw = await runSourceAsync(src);
  const lines = raw.map(l => { const m = l.match(/^(\w*Error): /); return m ? m[1] : l; });
  out.className = raw.some(l => /^\w*Error: /.test(l)) ? "err" : "";
  out.textContent = raw.length ? raw.join("\n") : "(no output)";
  const match = lines.length === q.a.length && q.a.every((x, i) => norm(x) === norm(lines[i]));
  if (match) {
    document.querySelectorAll(".ans").forEach((el, i) => { el.value = lines[i]; });
    $("#answerForm").requestSubmit();
    return;
  }
  view.tries++; view.wrong = (view.wrong || 0) + 1; me().streak = 0;
  const card = $("#qcard");
  card.classList.remove("shake"); void card.offsetWidth; card.classList.add("shake");
  beep("bad");
  updateReveal(false);
  const right = q.a.filter((x, i) => lines[i] !== undefined && norm(x) === norm(lines[i])).length;
  feedback(`Compiler output does not match yet: ${right} of ${q.a.length} lines correct. Attempt ${view.tries}.`, "bad");
}

/* ---------- modes, daily, custom, badges, cheat sheet, export, traces ---------- */
let customSet = [];
function modeOf(){ try { return localStorage.getItem("jsquest-mode") === "hard" ? "hard" : "easy"; } catch (e) { return "easy"; } }
function setMode(m){ try { localStorage.setItem("jsquest-mode", m); } catch (e) {} renderHome(); }
function refreshTop(){
  const p = me(), qs = view.qs || [];
  $("#score").textContent = totalPoints(p);
  const sp = $("#streakPill");
  sp.textContent = "Streak " + (p.streak || 0);
  sp.classList.toggle("hot", (p.streak || 0) >= 3);
  sp.classList.toggle("blaze", (p.streak || 0) >= 5);
  $("#prog").style.width = (qs.length ? qs.filter(q => p.solved[q.id]).length / qs.length * 100 : 0) + "%";
  const q = qs[view.index], done = !!q && !!(p.solved[q.id] || p.revealed[q.id]), tk = tokens();
  $("#skipBtn").textContent = `Skip token (${tk.skip})`;
  $("#skipBtn").disabled = done || tk.skip < 1;
  $("#timeBtn").textContent = `+30s token (${tk.time})`;
  $("#timeBtn").disabled = done || tk.time < 1 || !!view.timeUsed || !!view.timedOut;
}
const BADGES = [
  { name: "First clear", ok: p => levelsCleared(p) >= 1 },
  { name: "Perfect level", ok: p => Array.from({ length: 10 }, (_, i) => levelStats(p, i)).some(s => s.solved === 10) },
  { name: "Streak 5", ok: p => (p.best || 0) >= 5 },
  { name: "500 points", ok: p => totalPoints(p) >= 500 },
  { name: "Daily player", ok: p => Object.keys(p.solved).some(k => k.includes(":")) }
];
function renderExtras(p){
  $("#modeEasy").classList.toggle("on", modeOf() === "easy");
  $("#modeHard").classList.toggle("on", modeOf() === "hard");
  $("#badges").innerHTML = BADGES.map(b => `<span class="badge ${b.ok(p) ? "" : "off"}">${b.ok(p) ? "✓ " : ""}${b.name}</span>`).join("");
}
function dailyKey(){ return new Date().toISOString().slice(0, 10); }
function seededRandom(seed){
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
  return () => {
    h += 0x6D2B79F5; let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function dailyList(){
  const key = dailyKey(), rnd = seededRandom(key), arr = PROBLEMS.slice();
  for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; }
  return arr.slice(0, 10).map(q => ({ ...q, base: q.id, id: key + ":" + q.id }));
}
function startDaily(){
  view.level = 10; view.qs = dailyList(); view.index = 0; view.tries = 0; view.hint = false; view.wrong = 0;
  show("play"); renderQuestion();
}
function startCustom(){
  if (!customSet.length) return;
  view.level = 11; view.qs = customSet.slice(); view.index = 0; view.tries = 0; view.hint = false; view.wrong = 0;
  show("play"); renderQuestion();
}
function finishPractice(li, p){
  if (view.race) return finishRace();
  const solved = view.qs.filter(q => p.solved[q.id]).length;
  const pts = view.qs.reduce((s, q) => s + (p.solved[q.id] ? p.solved[q.id].pts : 0), 0);
  const isDaily = li === 10;
  $("#resKicker").textContent = isDaily ? "Daily challenge" : li === 13 ? "Review" : "Custom set";
  $("#resStars").innerHTML = "";
  $("#resTitle").textContent = solved === view.qs.length ? "All solved!" : "Set finished";
  $("#resText").textContent = `${solved} of ${view.qs.length} solved, ${pts} points this round.`;
  if (li === 15) $("#resText").textContent += " " + recordTest(solved, pts);
  $("#resNext").hidden = true;
  $("#resReview").hidden = true;
  $("#resReplay").onclick = () => { $("#result").hidden = true; if (isDaily) startDaily(); else { show("home"); renderHome(); } };
  $("#resMap").onclick = () => { show("home"); renderHome(); };
  $("#result").hidden = false;
  if (solved === view.qs.length) confetti();
}

const TRACES = {
  A1: [`console.log('Hii') prints Hii`, `var a is hoisted, so a is undefined and console.log(a) prints undefined`, `a1 = 20 is set on its line, so console.log(a1) prints 20`, `console.log('End') prints End`],
  A2: [`var a is hoisted as undefined, so the first log prints undefined`, `var a = 30 sets a, so the second log prints 30`, `var a; declares again without a value, so a stays 30 and the third log prints 30`],
  A3: [`debugger does nothing unless DevTools is open`, `console.log('Start') prints Start`, `var a = 30 sets a to 30`, `console.log(a) prints 30`, `console.log('End') prints End`],
  A4: [`debugger does nothing unless DevTools is open`, `console.log('Start') prints Start`, `let a has no value, so a is undefined`, `console.log(a) prints undefined`],
  A5: [`a = 50 assigns to the hoisted var a`, `console.log(a) prints 50`, `var a; does not reset a, so the next log still prints 50`, `a = 90 runs`, `console.log(a) prints 90`],
  A6: [`var a is hoisted and starts as undefined`, `console.log(a) runs before the declaration line and prints undefined`],
  A7: [`let a is hoisted but not initialized. It is in the temporal dead zone`, `console.log(a) reads a while it is still in the dead zone`, `Result: ReferenceError, and nothing after it runs`],
  A8: [`var a is hoisted as undefined`, `a = b runs, but b is a let still in its dead zone`, `Reading b throws ReferenceError and the program stops`],
  A9: [`let b has no value, so it is undefined. console.log(b) prints undefined`, `var c is also undefined. console.log(c) prints undefined`, `b = 30 and c = 40 set both values`, `console.log(b, c) prints 30 40`],
  A10: [`console.log('Start') prints Start`, `console.log('Hallo') prints Hallo`, `3 - 2 is 1, so the third log prints 1`, `var a1 is hoisted, and a1 = 40 sets it`, `console.log(a1) prints 40`],
  A11: [`console.log(a) runs before var a = 20 and prints undefined`, `var a = 20 sets a to 20`, `console.log(a) prints 20`, `The bare var a; does not change the value`],
  A12: [`var a = 10`, `var b = a copies the number 10 into b`, `b++ changes only b, making it 11`, `console.log(a, b) prints 10 11`],
  B1: [`var a, a1 and a2 are declared in the outer scope`, `Inside the block, var b = 25 leaks out of the block`, `let b1 and const b2 stay inside the block`, `console.log(a, a1, a2, b) prints 10 15 20 25`, `console.log(b1) looks outside the block, so it throws ReferenceError`],
  B2: [`fun() creates c, c1 and c2 inside its own function`, `fun() runs, then its variables are gone`, `console.log(c) looks outside the function, so it throws ReferenceError`],
  C1: [`sum(10, 20) runs and logs 30`, `sum has no return, so it returns undefined`, `result is undefined`, `console.log(result) prints undefined`],
  C2: [`op = sum(10, 15) returns 25`, `console.log(op) prints 25`, `sum(30, 40) returns 70, which is printed`],
  C3: [`demo has two parameters: p1 and p2`, `10 becomes p1 and 20 becomes p2`, `30, 40 and 50 are extra and are ignored`, `console.log prints 10 20`],
  C4: [`No arguments are passed`, `p1 and p2 are both undefined`, `console.log prints undefined undefined`],
  C5: [`a = 10 in the outer scope`, `demo(20) sets b to 20`, `a + b = 10 + 20 = 30`, `console.log prints 30`],
  X1: [`console.log(x) prints undefined because x is hoisted`, `var x = 5 sets x, so the next log prints 5`, `var x = 'JS' changes x, so the last log prints JS`],
  X2: [`typeof y: y is hoisted as undefined, so typeof gives 'undefined'`, `The second typeof y also gives 'undefined'`],
  X3: [`typeof z runs while z is in the dead zone`, `typeof does not protect a let variable, so it throws ReferenceError`],
  X4: [`var p = 1`, `var p = 2 replaces the value`, `console.log(p) prints 2`],
  X5: [`The outer q is 1`, `The block has its own let q = 2 and logs 2`, `After the block, the outer q = 1 is logged`],
  X6: [`if (true) runs the block`, `var m = 7 leaks out of the block`, `console.log(m) prints 7`],
  X7: [`if (true) runs the block`, `let n = 7 stays inside the block`, `console.log(n) outside the block throws ReferenceError`],
  X8: [`The loop uses var i, which belongs to the whole function`, `The loop ends when i reaches 3`, `console.log(i) prints 3`],
  X9: [`The loop uses let j, which exists only inside the loop`, `console.log(j) outside the loop throws ReferenceError`],
  X10: [`greet('Ravi') sets name to 'Ravi'`, `'Hi ' + 'Ravi' makes 'Hi Ravi'`, `return sends that string back`, `console.log prints Hi Ravi`],
  X11: [`f(1): a = 1 and b uses its default 5, so it prints 1 5`, `f(1, undefined): undefined triggers the default, so it prints 1 5`, `f(1, null): null is a real value, so there is no default. It prints 1 null`],
  X12: [`count(1, 2, 3) passes three arguments`, `arguments holds those three values`, `arguments.length is 3, which is returned and printed`],
  X13: [`mul(3): a = 3 and b is undefined`, `3 * undefined is NaN`, `console.log prints NaN`],
  X14: [`var hello is hoisted as undefined`, `The first typeof prints undefined`, `The assignment stores a function in hello`, `The second typeof prints function`],
  X15: [`Function declarations are hoisted completely`, `So typeof hi is already 'function' before its line`, `console.log prints function`],
  X16: [`f1 holds a function`, `f2 = f1 copies the same reference`, `f1 === f2 compares references, which are equal, so true`],
  X17: [`fn holds the named function fact`, `fn(4): 4 is not 1, so it returns 4 * fact(3)`, `fact(3) = 3 * fact(2), fact(2) = 2 * fact(1), fact(1) = 1`, `4 * 3 * 2 * 1 = 24`],
  X18: [`greet() runs`, `The parentheses make the arrow function return the object { msg: 'hello' }`, `.msg reads the value 'hello'`],
  X19: [`The first IIFE runs and prints A`, `The second IIFE runs and prints B`],
  X20: [`add(2) returns a function that remembers a = 2`, `add(2)(3) calls that function with b = 3`, `2 + 3 = 5 is printed`],
  X21: [`[1, 2, 3].map doubles each item`, `The new array is [2, 4, 6]`, `console.log prints the array`],
  X22: [`5 + '5': + with a string joins them into '55'`, `5 - '2': - turns '2' into 2, so 3`, `'5' * '2': both become numbers, so 10`],
  X23: [`x starts at 5`, `x += 3 makes x 8`, `x *= 2 makes x 16`, `console.log prints 16`],
  X24: [`10 / 0 is Infinity`, `0 / 0 has no real answer, so it is NaN`],
  X25: [`typeof NaN is 'number'`, `NaN === NaN is false, because NaN never equals anything, even itself`],
  Y1: [`5 == '5': the string becomes a number, so true`, `5 === '5': the types differ, so false`],
  Y2: [`'b' + 'a' joins into 'ba'`, `+'a' tries to make a number, which gives NaN`, `'ba' + NaN + 'a' = 'baNaNa'`],
  Y3: [`1 < 2 is true. Then true < 3 means 1 < 3, which is true`, `3 > 2 is true. Then true > 1 means 1 > 1, which is false`],
  Y4: [`[] becomes an empty string`, `'' + '' is an empty string`, `console.log prints an empty line`],
  Y5: [`[1, 2] becomes '1,2'`, `[3] becomes '3'`, `'1,2' + '3' = '1,23'`],
  Y6: [`typeof 1 is 'number'`, `typeof 'number' is 'string'`],
  Y7: [`Exponents group right to left: 3 ** 2 = 9 first`, `2 ** 9 = 512`],
  Y8: [`The remainder keeps the sign of the left number`, `7 = (-3) * (-2) + 1, so the remainder is 1`],
  Y9: [`0.1 + 0.2 is 0.30000000000000004 in binary floating point`, `That is not exactly 0.3, so the comparison is false`],
  Y10: [`Number('12px') fails on the letters, so it gives NaN`, `parseInt('12px') reads 12 and stops at the letter p`],
  Y11: [`new Boolean(false) is an object`, `Every object is truthy, so Boolean(...) is true`],
  Y12: [`arr.push(4) adds 4 to the same array`, `arr.length is now 4`],
  Y13: [`copy = obj stores the same object, not a copy`, `copy.a = 2 changes that shared object`, `obj.a is now 2`],
  Y14: [`s[0] = 'H' tries to change a character in a string`, `Strings cannot be changed that way, so nothing changes`, `console.log prints hello`],
  Y15: [`x = [1, 2] is a const`, `x = [3] tries to reassign the const`, `This throws TypeError, so nothing is printed`],
  Y16: [`The default sort compares items as strings: '1', '10', '9'`, `As strings, '10' comes before '9'`, `The result is [1, 10, 9]`],
  Y17: [`Math.max() with no arguments returns -Infinity`],
  Y18: [`4 is not in the array`, `indexOf returns -1 when nothing matches`],
  Y19: [`'abc'.length is 3`, `[].length is 0`, `3 + 0 = 3`],
  Y20: [`let creates a new i for each pass: 0, 1, 2`, `The setTimeout callbacks run after the loop finishes`, `Each callback logs its own i: 0, then 1, then 2`],
  Y21: [`var k is one variable shared by the whole loop`, `The loop ends with k = 2`, `fns[0]() returns k, which is now 2`, `console.log prints 2`],
  Y22: [`A function expression is a function`, `typeof gives 'function'`],
  Y23: [`A class is a function under the hood`, `typeof gives 'function'`],
  Y24: [`counter starts at 0`, `inc() returns counter++ and raises counter to 1`, `inc() again raises it to 2`, `console.log prints 2`],
  Y25: [`outer() creates t = 1 and returns the inner function`, `f() makes t 2`, `f() again makes t 3 and returns it`, `console.log prints 3`],
  Y26: [`person.greet() is called on person`, `this refers to person`, `'Hi ' + 'Asha' = 'Hi Asha'`],
  Y27: [`'5' - - '2': the first minus subtracts`, `The second minus turns '2' into -2`, `5 - (-2) = 7`],
  Y28: [`null only converts to 0 in < > <= >=, not in ==`, `So null == false is false`],
  Y29: [`!'' is true, so !!'' is false`, `false === false is true`],
  Y30: [`Array.isArray([]) is true`, `typeof [] is 'object'`, `true && true = true`],
  Y31: [`i starts at 0`, `The loop runs while i < 3: i becomes 1, 2, 3`, `When i is 3, the loop stops`, `console.log prints 3`],
  Y32: [`String(null) is the text 'null'`, `'null' + 1 = 'null1'`],
  G1: [`null == undefined is true (loose equality)`, `null === undefined is false, because the types differ`, `null == null is true`, `undefined == undefined is true`, `null == 0 is false, because null only equals null and undefined`],
  G2: [`undefined == 0 is false`, `null >= 0: null becomes 0, and 0 >= 0 is true`, `null > 0: 0 > 0 is false`, `null <= 0: 0 <= 0 is true`],
  X26: [`let u has no value, so it is undefined`, `console.log prints undefined`],
  X27: [`typeof null is 'object', a known quirk of JavaScript`],
  X28: [`null + 1: null becomes 0, so the result is 1`, `undefined + 1: undefined becomes NaN`],
  X29: [`null ?? 'default': null triggers the fallback, so default`, `undefined || 'fallback': undefined is falsy, so fallback`],
  H1: [`false == 0: both are 0, so true`, `true == 1: both are 1, so true`, `true == 2: 1 == 2 is false`, `false == '': '' becomes 0, so true`, `false == '0': '0' becomes 0, so true`, `true == '1': '1' becomes 1, so true`],
  H2: [`'' == 0: the empty string becomes 0, so true`, `'' === 0: the types differ, so false`, `'' == false: both become 0, so true`, `'' == null: false, because null only equals null and undefined`],
  H3: [`[] == false: [] becomes '' then 0, and false is 0, so true`, `[] == 0: true for the same reason`, `[] == '': true`, `[1] == 1: [1] becomes '1' then 1, so true`],
  H4: [`{} + []: the object becomes the text '[object Object]'`, `true + true: 1 + 1 = 2`, `true + false: 1 + 0 = 1`, `false + false: 0 + 0 = 0`, `typeof null is 'object'`],
  X30: [`'0' is a non-empty string, so it is truthy`, `The if block runs and prints yes`],
  X31: [`An empty array is an object, so it is truthy`, `The if block runs and prints out2`],
  X32: [`!!NaN: NaN is falsy, so !!NaN is false`, `!!'false': a non-empty string is truthy, so true`],
  X33: [`0 || '' || 'x': the first truthy value is 'x'`, `1 && 0 && 5: the && stops at the first falsy value, 0`],
  E1: [`The IIFE defines sum, returns 20 and is not used`, `The name sum inside the IIFE is local to it`, `var sum = 30 sets the outer sum`, `console.log(sum) prints 30`],
  E2: [`The IIFE runs and prints out1`, `Its name demo exists only inside the parentheses`, `demo() outside looks for a name that is not defined, so it throws ReferenceError`],
  E3: [`sqr(5): 5 * 5 = 25`, `sum(5, 10): 5 + 10 = 15`, `Both logs print their results`],
  D1: [`Function declarations are hoisted, so both demo versions exist before any line runs`, `The second declaration replaces the first`, `Every demo() call runs the second version and prints hii`],
  D2: [`The second sum declaration replaces the first before any line runs`, `sum(10, 20) runs the replacement and prints sum function`, `sum(5, 10) and sum(20, 30) also print sum function`, `sum1 is a named function expression, and sum1() prints sum function`],
  D3: [`let a = function () {...} stores a function in a`, `a() runs the function`, `console.log prints Anonymous`],
  F1: [`let a = 10`, `++a makes a 11, so 11 == 11 is true`, `a == a++: the left a is 11, a++ returns 11 and makes a 12, so 11 == 11 is true`, `++a makes a 13, a++ returns 13 and makes a 14, so 13 == 13 is true`],
  F2: [`let a = 10`, `b = a++ gives b the old value 10, and a becomes 11`, `a + b = 11 + 10 = 21`],
  F3: [`a = 10, and b is a const 20`, `(b++) tries to change the const b`, `This throws TypeError: assignment to a constant variable`],
  EL1: [`console.log('A') prints A`, `setTimeout queues B as a macrotask`, `Promise.then queues C as a microtask`, `console.log('D') prints D`, `The stack is empty, so the microtask runs and prints C`, `Then the timer runs and prints B`],
  EL2: [`setTimeout queues 'timeout' for later`, `Promise.then queues 'promise' as a microtask`, `queueMicrotask adds 'micro' after it`, `console.log('sync') prints sync`, `Microtasks run in order: promise, then micro`, `The timer runs last and prints timeout`],
  EL3: [`f() prints f start`, `await null pauses f and queues the rest as a microtask`, `f() returns, so console.log('end') prints end`, `The stack is empty, so f resumes and prints f after await`],
  EL4: [`Promise.resolve(1) gives 1`, `The first then returns 1 + 1 = 2`, `The second then logs 2 and returns 20`, `The third then logs 20`],
  EL5: [`setTimeout queues t1`, `Promise.then queues its callback as a microtask`, `console.log('s') prints s`, `The microtask prints p1 and queues t2 as a new timer`, `Timers run in order: t1, then t2`],
  TH2: [`const f = obj.reg copies the function, not the call`, `f() is called with no receiver`, `Strict mode sets this to undefined`, `this.name reads a property of undefined, so TypeError is thrown`],
  TH3: [`timer.start() runs with this = timer`, `The arrow function passed to setTimeout keeps that this`, `Later it reads this.seconds, which is 5`],
  TH4: [`timer.start() runs with this = timer`, `The plain function passed to setTimeout gets its own this`, `Called without an object, this is the global object, which has no seconds`, `this.seconds is undefined`],
  CL1: [`new Dog().speak() calls Dog's speak`, `super.speak() calls Animal's speak, which returns '...'`, `Dog adds 'Woof ' in front, giving Woof ...`],
  CL2: [`new Person('Ana') sets name on the instance`, `hi is on Person.prototype`, `hasOwnProperty('hi') checks only the instance, so false`, `p.hi() finds the method through the prototype`],
  CL3: [`c.double reads the property`, `The getter runs this._n * 2`, `this._n is 3, so the result is 6`],
  MS1: [`The right side gives a = undefined and b = null`, `The default for a applies because a is undefined, so a = 1`, `The default for b does not apply, because null is a value`, `console.log prints 1 null`],
  MS2: [`user.profile is null, so ?.name stops and gives undefined`, `?? turns undefined into 'none'`, `user.settings is undefined, so ?.theme gives undefined`],
  MS3: [`[...a, 3] builds a new array [1, 2, 3]`, `b[0] = 9 changes only b`, `a[0] is still 1, and b.length is 3`],
  BI1: [`new Set([1, 1, '1', 2]) drops the duplicate 1`, `'1' is a string, so it is kept as a separate value`, `The set holds 1, '1' and 2, so size is 3`],
  BI2: [`m.set(NaN, 'a') adds the key NaN`, `m.set(NaN, 'b') finds the same key and replaces the value`, `size is 1, and get(NaN) returns 'b'`],
  BI3: [`The first reduce starts with 1, then adds 2 and 3, giving 6`, `The second reduce has no items, so it returns the initial value 10`],
  BI4: [`a: undefined is dropped`, `b: () => 1 is a function, so it is dropped`, `c: 2 is kept`, `Result: {"c":2}`],
  BI5: [`Object.freeze makes x read-only`, `Strict mode throws when o.x = 2 tries to change it`, `The error is a TypeError`],
  GN1: [`gen() creates a generator and runs nothing yet`, `The first next() runs to yield 1 and returns value 1`, `The second next() runs to yield 2 and returns value 2`, `The third next() finishes, so done is true`],
  SY1: [`Symbol('x') creates a new unique symbol`, `typeof reports 'symbol'`],
  F4: [`var b = a copies 10 into b`, `b == a: 10 == 10 is true`, `'10' == 10: the string becomes the number 10, so true`],
};

/* ---------- race, review, tokens, level ranking, text results, shortcuts, cheat search ---------- */
$("#boardLevel").innerHTML = `<option value="all">All levels (total)</option>` + LEVEL_NAMES.map((n, i) => `<option value="${i}">Level ${i + 1}: ${esc(n)}</option>`).join("");
function tokens(){ const p = me(); if (!p.tokens) p.tokens = { skip: 3, time: 2 }; return p.tokens; }
function startRace(){
  const other = $("#raceName").value.trim().slice(0, 20);
  if (!store.current || !other || other === store.current) { toast("Enter a different name for player 2"); return; }
  view.race = { names: [store.current, other], turn: 0, profiles: [{ solved: {}, revealed: {}, streak: 0, best: 0 }, { solved: {}, revealed: {}, streak: 0, best: 0 }], qs: shuffle(PROBLEMS).slice(0, 10) };
  view.level = 12; view.qs = view.race.qs; view.index = 0; view.tries = 0; view.hint = false; view.wrong = 0;
  show("play"); renderQuestion();
}
function finishRace(){
  const pts = view.race.profiles.map(totalPoints), names = view.race.names;
  const winner = pts[0] === pts[1] ? "It is a tie" : (pts[0] > pts[1] ? names[0] : names[1]) + " wins";
  $("#resKicker").textContent = "Race finished";
  $("#resStars").innerHTML = "";
  $("#resTitle").textContent = winner;
  $("#resText").textContent = `${names[0]}: ${pts[0]} points. ${names[1]}: ${pts[1]} points.`;
  $("#resNext").hidden = true; $("#resReview").hidden = true;
  $("#resReplay").onclick = () => { $("#result").hidden = true; show("home"); renderHome(); };
  $("#resMap").onclick = () => { show("home"); renderHome(); };
  $("#result").hidden = false;
  if (pts[0] !== pts[1]) confetti();
}
function startReview(li){
  const p = me(), qs = levelIds(li).filter(q => !p.solved[q.id]);
  if (!qs.length) return;
  view.race = null; view.level = 13; view.qs = qs; view.index = 0; view.tries = 0; view.hint = false; view.wrong = 0;
  show("play"); renderQuestion();
}
function renderLevelBoard(li){
  renderPodium(false);
  const rows = Object.keys(store.players).map(name => {
    const p = store.players[name];
    const pts = levelIds(li).reduce((s, q) => s + (p.solved[q.id] ? p.solved[q.id].pts : 0), 0);
    return { name, pts, solved: levelStats(p, li).solved, stars: levelStats(p, li).stars };
  }).filter(r => r.solved > 0).sort((a, b) => b.pts - a.pts || b.solved - a.solved || a.name.localeCompare(b.name));
  $("#rows").innerHTML = rows.length
    ? rows.map((r, i) => `<tr class="${r.name === store.current ? "me" : ""}"><td class="rank">#${i + 1}</td><td>${esc(r.name)}</td><td>${r.stars} ★</td><td>${r.solved} / 10</td><td><b>${r.pts}</b></td></tr>`).join("")
    : `<tr><td colspan="5" class="empty">Nobody has played this level yet.</td></tr>`;
}
$("#boardLevel").addEventListener("change", () => renderBoardFor($("#boardLevel").value));
$("#boardBtn").addEventListener("click", () => { const v = $("#boardLevel").value; if (v !== "all") renderBoardFor(v); });
$("#raceBtn").addEventListener("click", startRace);
$("#skipBtn").addEventListener("click", () => {
  const tk = tokens(); if (tk.skip < 1) return;
  tk.skip--; me().streak = 0; saveStore();
  toast("Skipped. No points for this question.");
  nextQuestion();
});
$("#timeBtn").addEventListener("click", () => {
  const tk = tokens(); if (tk.time < 1 || view.timeUsed) return;
  tk.time--; view.timeUsed = true; view.start += 30000; saveStore(); refreshTop();
  toast("30 seconds added");
});
$("#copyText").addEventListener("click", async () => {
  const rows = Object.keys(store.players).map(name => {
    const p = store.players[name];
    return { name, pts: totalPoints(p), stars: totalStars(p), lv: levelsCleared(p) };
  }).sort((a, b) => b.pts - a.pts);
  const text = "JS Basics Quest results\n" + rows.map((r, i) => `${i + 1}. ${r.name}: ${r.pts} points, ${r.stars} stars, ${r.lv} of 10 levels cleared`).join("\n");
  try { await navigator.clipboard.writeText(text); toast("Results copied"); }
  catch (e) { toast("Copy is blocked in this viewer"); }
});
$("#pngBtn").addEventListener("click", () => {
  const rows = Object.keys(store.players).map(name => {
    const p = store.players[name];
    return { name, pts: totalPoints(p), stars: totalStars(p), lv: levelsCleared(p) };
  }).sort((a, b) => b.pts - a.pts).slice(0, 15);
  const W = 1200, H = 200 + Math.max(rows.length, 1) * 60;
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const x = c.getContext("2d");
  const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#0b1020"); g.addColorStop(1, "#2a1450");
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.fillStyle = "#e8ecff"; x.font = "bold 52px system-ui, sans-serif"; x.fillText("JS Basics Quest", 60, 90);
  x.fillStyle = "#97a3cc"; x.font = "24px system-ui, sans-serif"; x.fillText("Ranking · " + new Date().toLocaleDateString(), 60, 130);
  if (!rows.length) { x.fillText("No players yet", 60, 200); }
  rows.forEach((r, i) => {
    const y = 185 + i * 60;
    x.textAlign = "left";
    x.fillStyle = i === 0 ? "#fbbf24" : "#e8ecff"; x.font = "bold 28px system-ui, sans-serif";
    x.fillText("#" + (i + 1), 60, y);
    x.fillText(r.name, 160, y);
    x.fillStyle = "#97a3cc"; x.font = "24px system-ui, sans-serif";
    x.fillText(r.stars + " stars · " + r.lv + " / 10 levels", 560, y);
    x.fillStyle = "#fbbf24"; x.font = "bold 28px system-ui, sans-serif"; x.textAlign = "right";
    x.fillText(r.pts + " pts", W - 60, y);
  });
  c.toBlob(blob => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = "js-basics-quest-ranking.png";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
    toast("Image saved");
  });
});
document.addEventListener("keydown", e => {
  if (e.target.closest && e.target.closest("input, textarea")) return;
  if (e.key === "Escape") { $("#keys").hidden = true; $("#cheat").hidden = true; }
  if (e.key === "?") { const k = $("#keys"); k.hidden = !k.hidden; }
});
$("#keysClose").addEventListener("click", () => { $("#keys").hidden = true; });
document.addEventListener("keydown", e => {
  if (e.target.classList && e.target.classList.contains("ans") && e.key.length === 1) typeClick();
});
$("#shareBtn").addEventListener("click", async () => {
  const p = me();
  const data = { n: store.current, p: totalPoints(p), s: totalStars(p), l: levelsCleared(p) };
  const code = btoa(unescape(encodeURIComponent(JSON.stringify(data))));
  const url = location.href.split("#")[0] + "#r=" + code;
  try { await navigator.clipboard.writeText(url); toast("Share link copied"); }
  catch (e) { toast("Copy is blocked in this viewer"); }
});
$("#pdfBtn").addEventListener("click", () => { buildPrintSheet(); window.print(); });
$("#glossQ").addEventListener("input", e => {
  const t = e.target.value.trim().toLowerCase();
  document.querySelectorAll("#cheatList li").forEach(li => { li.hidden = !!t && !li.textContent.toLowerCase().includes(t); });
});
document.addEventListener("keydown", e => {
  if ($("#play").hidden || (e.target.closest && e.target.closest("input, textarea"))) return;
  const k = e.key.toLowerCase();
  if (k === "n" && !$("#actBtn").disabled && $("#actBtn").textContent.trim() === "Next →") nextQuestion();
  else if (k === "h" && !$("#hintBtn").disabled && !$("#hintBtn").hidden) $("#hintBtn").click();
  else if (k === "r" && !$("#revealBtn").disabled) $("#revealBtn").click();
});

/* ---------- events ---------- */
$("#modeEasy").addEventListener("click", () => setMode("easy"));
$("#modeHard").addEventListener("click", () => setMode("hard"));
$("#dailyBtn").addEventListener("click", () => { if (!store.current) { toast("Enter your name first"); return; } startDaily(); });
$("#cheatBtn").addEventListener("click", () => { $("#cheat").hidden = false; });
$("#cheatBtn2").addEventListener("click", () => { $("#cheat").hidden = false; });
$("#cheatClose").addEventListener("click", () => { $("#cheat").hidden = true; });
$("#exportBtn").addEventListener("click", () => {
  const rows = [["Player", "Points", "Stars", "Levels cleared", "Best streak", "Problems solved"]];
  Object.keys(store.players).forEach(name => {
    const p = store.players[name];
    rows.push([name, totalPoints(p), totalStars(p), levelsCleared(p), p.best || 0, Object.keys(p.solved).length]);
  });
  const ta = $("#csvOut");
  ta.value = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
  ta.hidden = false; $("#copyCsv").hidden = false;
});
$("#copyCsv").addEventListener("click", async () => {
  const ta = $("#csvOut");
  try { await navigator.clipboard.writeText(ta.value); toast("CSV copied"); }
  catch (e) { ta.select(); toast("Press Ctrl+C to copy the CSV"); }
});
$("#nameForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = $("#nameInput").value.trim().slice(0, 20);
  if (!name) { $("#nameInput").focus(); toast("Please enter a name"); return; }
  const pin = $("#pinInput").value.trim();
  const existing = store.players[name];
  if (existing && existing.pin) {
    if (pin !== existing.pin) { toast("Wrong PIN for this name"); return; }
  } else if (!existing) {
    if (!/^\d{4,6}$/.test(pin)) { toast("Create a PIN of 4 to 6 digits"); $("#pinInput").focus(); return; }
    store.players[name] = { solved: {}, revealed: {}, pin: pin, streak: 0, best: 0 };
  }
  store.current = name;
  saveStore();
  if (!tourDone()) startTour();
  renderHome();
});
$("#switchBtn").addEventListener("click", () => {
  store.current = ""; saveStore(); $("#nameInput").value = ""; renderHome();
  $("#nameInput").focus();
});
$("#map").addEventListener("click", e => {
  const tile = e.target.closest(".tile");
  if (!tile || tile.disabled) return;
  startLevel(Number(tile.dataset.li));
});
function renderProMap(p, hasName){
  $("#proMap").innerHTML = PRO_NAMES.map((name, k) => {
    const li = PRO_BASE + k, st = levelStats(p, li), locked = !unlocked(p, li);
    return `<button class="tile pro ${locked ? "locked" : ""}" data-li="${li}" ${locked || !hasName ? "disabled" : ""} style="animation-delay:${k * 30}ms">
      <span class="tnum">${k + 1}</span>
      <span class="tname">${esc(name)}</span>
      <span class="stars">${starsHTML(st.stars)}</span>
      <span class="tsub">${locked ? (k === 0 ? "Locked. Finish Final Boss first" : "Locked. Clear the previous level first") : st.solved + " / 10 solved"}</span>
    </button>`;
  }).join("");
}
$("#proMap").addEventListener("click", e => {
  const tile = e.target.closest(".tile");
  if (!tile || tile.disabled) return;
  startLevel(Number(tile.dataset.li));
});
function drawShape(x, p, shape){
  if (shape === "circle") { x.beginPath(); x.arc(0, 0, p.s / 2, 0, Math.PI * 2); x.fill(); return; }
  if (shape === "star") {
    x.beginPath();
    for (let i = 0; i < 10; i++) { const r = i % 2 ? p.s / 4 : p.s / 1.6, a = Math.PI / 5 * i; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
    x.closePath(); x.fill(); return;
  }
  if (shape === "triangle") { x.beginPath(); x.moveTo(0, -p.s / 2); x.lineTo(p.s / 2, p.s / 2); x.lineTo(-p.s / 2, p.s / 2); x.closePath(); x.fill(); return; }
  x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
}
const TOPIC_SHAPE = { scope: "circle", async: "star", coercion: "triangle", builtins: "rect", mixed: "circle" };
function typeClick(){
  if (!soundOn) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const t = audioCtx.currentTime, o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = "square"; o.frequency.value = 1400 + Math.random() * 300;
    g.gain.setValueAtTime(.025, t); g.gain.exponentialRampToValueAtTime(.0001, t + .03);
    o.connect(g); g.connect(outNode());
    o.start(t); o.stop(t + .04);
  } catch (e) {}
}
function runSourceAsync(src){
  return new Promise(resolve => {
    const lines = [], ids = [];
    const fake = { log: (...a) => lines.push(a.map(x => fmtVal(x, false)).join(" ")) };
    fake.error = fake.warn = fake.info = fake.log;
    const st = (fn, ms, ...args) => { const id = setTimeout(() => fn(...args), Number(ms) || 0); ids.push(["t", id]); return id; };
    const si = (fn, ms, ...args) => { const id = setInterval(() => fn(...args), Number(ms) || 0); ids.push(["i", id]); return id; };
    try { new Function("console", "setTimeout", "setInterval", "queueMicrotask", src)(fake, st, si, queueMicrotask); }
    catch (e) { lines.push(`${e.name}: ${e.message}`); }
    setTimeout(() => { ids.forEach(([k, id]) => k === "t" ? clearTimeout(id) : clearInterval(id)); resolve(lines); }, 150);
  });
}
function renderLevelPath(p){ $("#pathFill").style.width = (levelsCleared(p) / 10 * 100) + "%"; }
function renderTopicBars(p){
  const topics = [["scope", "Closures & scope"], ["async", "Async & event loop"], ["coercion", "Coercion & gotchas"], ["builtins", "Arrays & built-ins"], ["mixed", "Mixed"]];
  const pro = PROBLEMS.slice(PRO_START);
  $("#topicBars").innerHTML = topics.map(([t, label]) => {
    const qs = pro.filter(q => q.tag === t), solved = qs.filter(q => p.solved[q.id]).length;
    const pct = qs.length ? Math.round(solved / qs.length * 100) : 0;
    return `<div class="tbar"><span>${label}</span><div class="tbar-track"><i style="width:${pct}%"></i></div><b>${solved}/${qs.length}</b></div>`;
  }).join("");
}
function playDays(){
  try { return JSON.parse(localStorage.getItem("jsquest-days-" + store.current) || "[]"); } catch (e) { return []; }
}
function recordDay(){
  const days = playDays(), today = dailyKey();
  if (days.includes(today)) return;
  days.push(today);
  try { localStorage.setItem("jsquest-days-" + store.current, JSON.stringify(days)); } catch (e) {}
}
function renderCalendar(){
  const set = new Set(playDays()), now = new Date(), cells = [];
  for (let i = 34; i >= 0; i--) {
    const d = new Date(now); d.setDate(now.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    cells.push(`<i class="${set.has(key) ? "on" : ""}" title="${key}"></i>`);
  }
  $("#calendar").innerHTML = cells.join("");
  let streak = 0; const d = new Date();
  while (set.has(d.toISOString().slice(0, 10))) { streak++; d.setDate(d.getDate() - 1); }
  $("#streakDays").textContent = streak;
}
function showSharedResult(){
  const m = location.hash.match(/^#r=(.+)$/);
  if (!m) return;
  try {
    const d = JSON.parse(decodeURIComponent(escape(atob(m[1]))));
    $("#resKicker").textContent = "Shared result (self-reported)";
    $("#resStars").innerHTML = [1, 2, 3].map(i => `<span class="star ${i <= Math.min(3, d.s) ? "on" : ""}">★</span>`).join("");
    $("#resTitle").textContent = d.n + ": " + d.p + " points";
    $("#resText").textContent = d.s + " stars and " + d.l + " of 10 levels cleared.";
    $("#resNext").hidden = true; $("#resReview").hidden = true;
    $("#resReplay").onclick = () => { $("#result").hidden = true; };
    $("#resMap").onclick = () => { $("#result").hidden = true; };
    $("#result").hidden = false;
  } catch (e) {}
}
/* ---------- round 4: explain-it, hints, concept cards, boards, polish, export, difficulty ---------- */
function noMotion(){ return document.documentElement.classList.contains("no-motion") || matchMedia("(prefers-reduced-motion: reduce)").matches; }
function applyMotion(){
  let off = false; try { off = localStorage.getItem("jsquest-motion") === "off"; } catch (e) {}
  document.documentElement.classList.toggle("no-motion", off);
  $("#motionBtn").textContent = "Motion: " + (off ? "off" : "on");
}
$("#motionBtn").addEventListener("click", () => {
  const off = !document.documentElement.classList.contains("no-motion");
  try { localStorage.setItem("jsquest-motion", off ? "off" : "on"); } catch (e) {}
  applyMotion();
});
applyMotion();

const HAND_DIFF = {"A6":"medium","A1":"medium","A3":"easy","A10":"easy","A4":"easy","A5":"hard","X1":"hard","X2":"medium","X4":"easy","A11":"medium","A2":"hard","A9":"easy","A12":"easy","X5":"medium","Y12":"easy","Y13":"medium","Y14":"medium","Y19":"easy","Y24":"medium","Y31":"easy","A7":"medium","A8":"medium","X3":"medium","B1":"medium","X6":"medium","X7":"medium","X8":"medium","X9":"medium","B2":"medium","C4":"easy","C1":"easy","C2":"easy","C3":"easy","C5":"easy","X10":"easy","X11":"medium","X12":"easy","X13":"easy","X14":"medium","D3":"easy","D1":"hard","D2":"hard","E1":"medium","E3":"easy","X15":"medium","X16":"easy","X17":"easy","X18":"easy","X19":"easy","X21":"easy","X20":"medium","X22":"medium","X23":"easy","X24":"easy","X25":"hard","Y4":"medium","Y5":"medium","Y6":"easy","Y7":"medium","Y8":"easy","F1":"hard","F2":"medium","F3":"medium","F4":"medium","Y20":"hard","Y21":"medium","Y22":"easy","Y23":"medium","Y25":"medium","Y26":"medium","G1":"hard","G2":"hard","X26":"easy","X27":"medium","X28":"hard","X29":"hard","Y10":"hard","Y11":"medium","Y28":"medium","Y32":"easy","H1":"hard","H2":"hard","H3":"hard","X30":"medium","X31":"medium","X32":"hard","X33":"medium","Y1":"medium","Y3":"hard","Y29":"medium","E2":"medium","H4":"hard","Y2":"hard","Y9":"medium","Y15":"medium","Y16":"medium","Y17":"medium","Y18":"easy","Y27":"medium","Y30":"medium","EL1":"hard","EL2":"hard","EL3":"medium","EL4":"easy","EL5":"hard","TH2":"hard","TH3":"medium","TH4":"medium","CL1":"medium","CL2":"medium","CL3":"medium","MS1":"medium","MS2":"hard","MS3":"medium","BI1":"medium","BI2":"medium","BI3":"medium","BI4":"medium","BI5":"hard","GN1":"hard","SY1":"easy","P001":"easy","P002":"medium","P003":"medium","P004":"medium","P005":"medium","P006":"medium","P007":"medium","P008":"hard","P009":"medium","P010":"hard","P011":"easy","P012":"medium","P013":"easy","P014":"medium","P015":"easy","P016":"easy","P017":"easy","P018":"hard","P019":"easy","P020":"easy","P021":"medium","P022":"medium","P023":"medium","P024":"easy","P025":"easy","P026":"medium","P027":"medium","P028":"medium","P029":"easy","P030":"medium","P031":"easy","P032":"easy","P033":"easy","P034":"medium","P035":"easy","P036":"easy","P037":"medium","P038":"easy","P039":"hard","P040":"hard","P041":"medium","P042":"hard","P043":"hard","P044":"medium","P045":"medium","P046":"easy","P047":"easy","P048":"medium","P049":"medium","P050":"easy","P051":"hard","P052":"easy","P053":"easy","P054":"medium","P055":"medium","P056":"medium","P057":"easy","P058":"medium","P059":"medium","P060":"easy","P061":"easy","P062":"easy","P063":"medium","P064":"medium","P065":"medium","P066":"medium","P067":"hard","P068":"medium","P069":"easy","P070":"medium","P071":"medium","P072":"medium","P073":"hard","P074":"hard","P075":"easy","P076":"medium","P077":"medium","P078":"easy","P079":"easy","P080":"easy","P081":"medium","P082":"easy","P083":"easy","P084":"hard","P085":"medium","P086":"hard","P087":"medium","P088":"easy","P089":"medium","P090":"hard","P091":"medium","P092":"easy","P093":"medium","P094":"easy","P095":"easy","P096":"easy","P097":"easy","P098":"medium","P099":"medium","P100":"medium","P101":"easy","P102":"hard","P103":"medium","P104":"medium","P105":"medium","P106":"medium","P107":"medium","P108":"easy","P109":"hard","P110":"easy","P111":"medium","P112":"medium","P113":"easy","P114":"easy","P115":"medium","P116":"easy","P117":"medium","P118":"hard","P119":"hard","P120":"medium","P121":"medium","P122":"easy","P123":"easy","P124":"medium","P125":"easy","P126":"medium","P127":"hard","P128":"easy","P129":"easy","P130":"easy","P131":"easy","P132":"easy","P133":"easy","P134":"hard","P135":"medium","P136":"hard","P137":"easy","P138":"medium","P139":"medium","P140":"easy","P141":"hard","P142":"easy","P143":"easy","P144":"easy","P145":"easy","P146":"hard","P147":"medium","P148":"hard","P149":"easy","P150":"easy","P151":"hard","P152":"easy","P153":"easy","P154":"hard","P155":"hard","P156":"easy","P157":"easy","P158":"medium","P159":"easy","P160":"medium","P161":"easy","P162":"easy","P163":"easy","P164":"hard","P165":"easy","P166":"medium","P167":"easy","P168":"easy","P169":"easy","P170":"easy","P171":"easy","P172":"easy","P173":"easy","P174":"hard","P175":"hard","P176":"easy","P177":"easy","P178":"easy","P179":"hard","P180":"easy","P181":"medium","P182":"medium","P183":"easy","P184":"medium","P185":"hard","P186":"medium","P187":"easy","P188":"easy","P189":"easy","P190":"easy","P191":"easy","P192":"medium","P193":"easy","P194":"easy","P195":"easy","P196":"easy","P197":"hard","P198":"medium","P199":"medium","P200":"medium","P201":"medium","P202":"easy","P203":"easy","P204":"medium","P205":"hard","P206":"easy","P207":"easy","P208":"hard","P209":"hard","P210":"easy","P211":"easy","P212":"easy","P213":"easy","P214":"hard","P215":"medium","P216":"hard","P217":"medium","P218":"easy","P219":"easy","P220":"easy","P221":"easy","P222":"easy","P223":"easy","P224":"hard","P225":"medium","P226":"easy","P227":"easy","P228":"hard","P229":"easy","P230":"hard","P231":"hard","P232":"medium","P233":"easy","P234":"medium","P235":"easy","P236":"medium","P237":"hard","P238":"easy","P239":"medium","P240":"hard","P241":"easy","P242":"easy","P243":"easy","P244":"medium","P245":"easy","P246":"hard","P247":"medium","P248":"hard","P249":"hard","P250":"hard","P251":"hard","P252":"medium","P253":"hard","P254":"medium","P255":"medium","P256":"hard","P257":"hard","P258":"medium","P259":"hard","P260":"medium","P261":"hard","P262":"easy","P263":"hard","P264":"hard","P265":"medium","P266":"hard","P267":"hard","P268":"easy","P269":"medium","P270":"easy","P271":"easy","P272":"medium","P273":"medium","P274":"medium","P275":"hard","P276":"hard","P277":"medium","P278":"medium","P279":"hard","P280":"hard","P281":"hard","P282":"hard","P283":"hard","P284":"hard","P285":"medium","P286":"medium","P287":"easy","P288":"hard","P289":"hard","P290":"hard","P291":"hard","P292":"hard","P293":"medium","P294":"medium","P295":"hard","P296":"easy","P297":"hard","P298":"easy","P299":"hard","P300":"hard","P301":"medium","P302":"easy","P303":"medium","P304":"hard","P305":"hard","P306":"medium","P307":"hard","P308":"easy","P309":"easy","P310":"medium","P311":"medium","P312":"medium","P313":"hard","P314":"medium","P315":"medium","P316":"hard","P317":"medium","P318":"medium","P319":"easy","P320":"easy","P321":"hard","P322":"medium","P323":"hard","P324":"hard","P325":"easy","P326":"medium","P327":"hard","P328":"medium","P329":"medium","P330":"hard","P331":"medium","P332":"hard","P333":"hard","P334":"hard","P335":"hard","P336":"hard","P337":"hard","P338":"hard","P339":"medium","P340":"medium","P341":"medium","P342":"medium","P343":"medium","P344":"easy","P345":"hard","P346":"medium","P347":"hard","P348":"hard","P349":"hard","P350":"medium","P351":"easy","P352":"easy","P353":"easy","P354":"medium","P355":"medium","P356":"medium","P357":"medium","P358":"hard","P359":"hard","P360":"hard","P361":"easy","P362":"easy","P363":"medium","P364":"medium","P365":"easy","P366":"medium","P367":"easy","P368":"easy","P369":"easy","P370":"easy","P371":"hard","P372":"hard","P373":"easy","P374":"hard","P375":"medium","P376":"medium","P377":"hard","P378":"hard","P379":"easy","P380":"easy","P381":"hard","P382":"medium","P383":"easy","P384":"medium","P385":"easy","P386":"medium","P387":"easy","P388":"hard","P389":"hard","P390":"hard","P391":"hard","P392":"medium","P393":"easy","P394":"hard","P395":"easy","P396":"easy","P397":"hard","P398":"medium","P399":"medium","P400":"easy","P401":"hard","P402":"easy","P403":"easy","P404":"medium","P405":"hard","P406":"easy","P407":"medium","P408":"easy","P409":"easy","P410":"easy","P411":"easy","P412":"easy","P413":"medium","P414":"easy","P415":"easy","P416":"easy","P417":"easy","P418":"hard","P419":"hard","P420":"medium","P421":"easy","P422":"easy","P423":"easy","P424":"hard","P425":"hard","P426":"easy","P427":"easy","P428":"hard","P429":"easy","P430":"easy","P431":"easy","P432":"easy","P433":"hard","P434":"easy","P435":"medium","P436":"easy","P437":"easy","P438":"easy","P439":"hard","P440":"easy","P441":"easy","P442":"easy","P443":"medium","P444":"easy","P445":"hard","P446":"easy","P447":"easy","P448":"medium","P449":"medium","P450":"easy","P451":"hard","P452":"medium","P453":"hard","P454":"easy","P455":"hard","P456":"hard","P457":"hard","P458":"hard","P459":"easy","P460":"easy","P461":"easy","P462":"easy","P463":"easy","P464":"hard","P465":"medium","P466":"medium","P467":"hard","P468":"easy","P469":"easy","P470":"easy","P471":"medium","P472":"easy","P473":"medium","P474":"hard","P475":"hard","P476":"medium","P477":"easy","P478":"easy","P479":"medium","P480":"medium","P481":"medium","P482":"medium","P483":"medium","P484":"medium","P485":"hard","P486":"hard","P487":"easy","P488":"hard","P489":"medium","P490":"medium","P491":"easy","P492":"medium","P493":"hard","P494":"hard","P495":"medium","P496":"medium","P497":"medium","P498":"medium","P499":"medium","P500":"easy"};
function diffOf(q){ if (HAND_DIFF[q.id]) return HAND_DIFF[q.id]; const n = q.c.split("\n").length; return n <= 2 ? "easy" : n <= 5 ? "medium" : "hard"; }

const HINTS = [
  [/setTimeout/, "Timers run after all synchronous code and microtasks finish."],
  [/Promise|\.then\(|queueMicrotask|await/, "Promise callbacks and await continuations run as microtasks, before timers."],
  [/async /, "An async function runs synchronously until its first await."],
  [/\bthis\b/, "this depends on how the function is called, unless it is an arrow function."],
  [/\bvar\b/, "var is hoisted to the top of its function and starts as undefined."],
  [/\blet\b|\bconst\b/, "let and const are block scoped and cannot be read before their line."],
  [/typeof/, "typeof returns a string naming the type."],
  [/==[^=]|!=[^=]/, "Loose equality converts types before comparing."],
  [/"[^"]*" \+|\+ *"/, "A plus with a string joins the values as text."],
  [/Object\.freeze|"use strict"/, "Strict mode and frozen objects throw on invalid changes."],
  [/\.map\(|\.filter\(|\.reduce\(/, "map, filter and reduce return new values and leave the original array alone."],
  [/=>/, "Arrow functions take this from where they are written."],
  [/function\*|yield/, "A generator pauses at each yield and resumes on the next next() call."],
  [/Set\(|Map\(/, "Sets and Maps keep unique keys in insertion order."],
  [/\.sort\(/, "Default sort compares items as text."],
  [/NaN/, "NaN is never equal to anything, including itself."],
  [/null/, "null becomes 0 in arithmetic, and only loosely equals null or undefined."],
  [/undefined/, "A variable with no assigned value is undefined."],
  [/return/, "A function's result is whatever its return statement hands back."],
  [/class /, "Classes are functions under the hood, and super reaches the parent class."],
  [/\?\?|\?\./, "?? and ?. only react to null and undefined, not to other falsy values."],
  [/\bfor\b/, "A loop variable declared with var is shared, while one declared with let is new each pass."]
];
function conceptHint(q){ const hit = HINTS.find(([re]) => re.test(q.c)); return hit ? hit[1] : ""; }

function startExplain(){
  view.race = null; view.level = 17; view.explain = true;
  view.qs = shuffle(PROBLEMS).slice(0, 10);
  view.index = 0; view.tries = 0; view.hint = false; view.wrong = 0;
  show("play"); renderQuestion();
}
function renderExplainOptions(q, done){
  const wrongs = shuffle(PROBLEMS.filter(x => x !== q).map(x => x.e)).slice(0, 2);
  const opts = shuffle([q.e, ...wrongs]);
  $("#inputs").innerHTML = `<div class="explain-opts">${opts.map(t => `<button class="btn ghost explain-opt" type="button" data-ok="${t === q.e ? 1 : 0}" ${done ? "disabled" : ""}>${esc(t)}</button>`).join("")}</div>`;
  $("#actBtn").hidden = true;
  ["timeBtn", "skipBtn", "revealBtn"].forEach(id => $("#" + id).hidden = true);
  $("#fb").className = "fb"; $("#fb").textContent = done ? "" : "Which explanation matches this code?";
}
$("#inputs").addEventListener("click", e => {
  const b = e.target.closest(".explain-opt");
  if (!b || !view.explain || b.disabled) return;
  const ok = b.dataset.ok === "1";
  document.querySelectorAll(".explain-opt").forEach(x => { x.disabled = true; if (x.dataset.ok === "1") x.classList.add("ok"); });
  if (!ok) b.classList.add("no");
  showExpl(currentQ());
  feedback(ok ? "Right. That is the explanation." : "Not this one. The green option matches the code.", ok ? "ok" : "bad");
  const nb = document.createElement("button");
  nb.type = "button"; nb.className = "btn"; nb.textContent = "Next →";
  nb.addEventListener("click", nextQuestion);
  $("#inputs").appendChild(nb);
});

function renderBoardFor(v){
  if (v === "all") { renderBoard(); return; }
  if (v.startsWith("topic:")) { renderPodium(false); renderTopicBoard(v.slice(6)); return; }
  renderLevelBoard(Number(v));
}
function renderTopicBoard(tag){
  const ids = new Set(PROBLEMS.slice(PRO_START).filter(q => q.tag === tag).map(q => q.id));
  const rows = Object.keys(store.players).map(name => {
    const p = store.players[name];
    const solved = Object.keys(p.solved).filter(id => ids.has(id));
    return { name, solved: solved.length, pts: solved.reduce((s, id) => s + p.solved[id].pts, 0) };
  }).filter(r => r.solved > 0).sort((a, b) => b.pts - a.pts || b.solved - a.solved || a.name.localeCompare(b.name));
  $("#rows").innerHTML = rows.length
    ? rows.map((r, i) => `<tr class="${r.name === store.current ? "me" : ""}"><td class="rank">#${i + 1}</td><td>${esc(r.name)}</td><td>—</td><td>${r.solved} / ${ids.size}</td><td><b>${r.pts}</b></td></tr>`).join("")
    : `<tr><td colspan="5" class="empty">Nobody has solved a question in this topic yet.</td></tr>`;
}
[["scope", "Closures & scope"], ["async", "Async & event loop"], ["coercion", "Coercion & gotchas"], ["builtins", "Arrays & built-ins"], ["mixed", "Mixed"]]
  .forEach(([t, label]) => $("#boardLevel").insertAdjacentHTML("beforeend", `<option value="topic:${t}">Pro · ${label}</option>`));

function recordTest(solved, pts){
  const key = "jsquest-best-test-" + store.current;
  let best = { solved: 0, pts: 0 };
  try { best = JSON.parse(localStorage.getItem(key)) || best; } catch (e) {}
  const better = solved > best.solved || (solved === best.solved && pts > best.pts);
  if (better) { best = { solved, pts }; try { localStorage.setItem(key, JSON.stringify(best)); } catch (e) {} }
  return better ? "New personal best!" : `Your best is ${best.solved} solved and ${best.pts} points.`;
}

const CONCEPTS = [
  { tag: "scope", title: "Closures & scope", rules: ["Each function call creates its own variables.", "A closure keeps the variables it can see, not copies of their values.", "let is block scoped; var is function scoped and hoisted."] },
  { tag: "async", title: "Async & event loop", rules: ["Synchronous code always runs first.", "Promise callbacks and await continuations run before timers.", "await pauses only its own async function."] },
  { tag: "coercion", title: "Coercion & gotchas", rules: ["== converts types; === does not.", "+ with a string joins text; - * / convert to numbers.", "Only 0, empty string, null, undefined, NaN and false are falsy."] },
  { tag: "builtins", title: "Arrays & built-ins", rules: ["map, filter and reduce return new values.", "slice copies; splice changes the original array.", "Default sort compares items as text, so pass a function for numbers."] },
  { tag: "mixed", title: "Mixed", rules: ["Check hoisting, coercion and timing one step at a time."] }
];
const CONCEPT_FIRST_LEVEL = { scope: 0, async: 12, coercion: 24, builtins: 36, mixed: 48 };
function renderConcepts(p){
  $("#conceptList").innerHTML = CONCEPTS.map(c => {
    const open = levelStats(p, PRO_BASE + CONCEPT_FIRST_LEVEL[c.tag]).passed;
    return `<div class="panel" style="margin:8px 0; padding:12px">
      <b>${c.title}</b>
      ${open ? `<ul class="cheat">${c.rules.map(r => `<li>${esc(r)}</li>`).join("")}</ul>` : `<div class="tsub">Pass the first level of this topic to unlock.</div>`}
    </div>`;
  }).join("");
}
$("#conceptBtn").addEventListener("click", () => { renderConcepts(me()); $("#concepts").hidden = false; });
$("#conceptClose").addEventListener("click", () => { $("#concepts").hidden = true; });
$("#explainBtn").addEventListener("click", () => { if (!store.current) { toast("Enter your name first"); return; } startExplain(); });

function buildPrintSheet(){
  const rows = Object.keys(store.players).map(name => {
    const p = store.players[name];
    return { name, pts: totalPoints(p), stars: totalStars(p), lv: levelsCleared(p), solved: Object.keys(p.solved).length };
  }).sort((a, b) => b.pts - a.pts);
  $("#printSheet").innerHTML = `<h1>JS Basics Quest results</h1><p>${new Date().toLocaleDateString()}</p>
    <table><thead><tr><th>Rank</th><th>Player</th><th>Points</th><th>Stars</th><th>Levels</th><th>Solved</th></tr></thead><tbody>
    ${rows.map((r, i) => `<tr><td>${i + 1}</td><td>${esc(r.name)}</td><td>${r.pts}</td><td>${r.stars}</td><td>${r.lv} / 10</td><td>${r.solved}</td></tr>`).join("")}
    </tbody></table>`;
}

/* keyboard-only navigation on the home screen */
document.addEventListener("keydown", e => {
  if ($("#home").hidden || !$("#result").hidden || !$("#keys").hidden || !$("#cheat").hidden) return;
  if (e.target.closest && e.target.closest("input, textarea, select")) return;
  const map = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: "down", ArrowUp: "up" };
  if (!(e.key in map)) return;
  const tiles = [...document.querySelectorAll("#home .tile:not(:disabled)")];
  if (!tiles.length) return;
  e.preventDefault();
  const top0 = tiles[0].getBoundingClientRect().top;
  const row = tiles.findIndex(t => Math.abs(t.getBoundingClientRect().top - top0) > 4);
  const cols = row === -1 ? tiles.length : row;
  let i = tiles.indexOf(document.activeElement);
  const d = map[e.key];
  if (i < 0) i = 0;
  else i = d === "down" ? i + cols : d === "up" ? i - cols : i + d;
  SFX.nav();
  tiles[Math.min(tiles.length - 1, Math.max(0, i))].focus();
});

var miniTimer = null;
function startTopic(){
  const topic = $("#proTopic").value;
  const diff = $("#proDiff").value;
  const pool = PROBLEMS.slice(PRO_START).filter(q => (topic === "all" || q.tag === topic) && (diff === "all" || diffOf(q) === diff));
  view.race = null; view.level = 14; view.qs = shuffle(pool).slice(0, 10);
  view.index = 0; view.tries = 0; view.hint = false; view.wrong = 0;
  show("play"); renderQuestion();
}
function startMini(){
  view.race = null; view.level = 15;
  view.qs = shuffle(PROBLEMS.slice(PRO_START)).slice(0, 10);
  view.index = 0; view.tries = 0; view.hint = false; view.wrong = 0;
  show("play"); renderQuestion();
  const pill = $("#miniPill"); pill.hidden = false;
  const end = Date.now() + 5 * 60 * 1000;
  const tick = () => {
    const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
    pill.textContent = "Test " + Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0");
    if (left <= 0) { clearInterval(miniTimer); miniTimer = null; toast("Time is up"); finishPractice(15, me()); }
  };
  tick();
  miniTimer = setInterval(tick, 250);
}
function startReviewMissed(){
  const p = me();
  const qs = shuffle(PROBLEMS.filter(q => p.missed && p.missed[q.id] && !p.solved[q.id] && !p.revealed[q.id])).slice(0, 20);
  if (!qs.length) { toast("No missed questions to review"); return; }
  view.race = null; view.level = 16; view.qs = qs; view.index = 0; view.tries = 0; view.hint = false; view.wrong = 0;
  show("play"); renderQuestion();
}
$("#topicBtn").addEventListener("click", () => { if (!store.current) { toast("Enter your name first"); return; } startTopic(); });
$("#miniBtn").addEventListener("click", () => { if (!store.current) { toast("Enter your name first"); return; } startMini(); });
$("#reviewBtn").addEventListener("click", () => { if (!store.current) { toast("Enter your name first"); return; } startReviewMissed(); });
$("#backBtn").addEventListener("click", () => { show("home"); renderHome(); });
$("#backBtn2").addEventListener("click", () => { show("home"); renderHome(); });
$("#boardBtn").addEventListener("click", () => { show("board"); renderBoard(); });

/* ---------- shared database: results, question edits, interviewer tools ---------- */
const ORIG = {};
PROBLEMS.forEach(q => { ORIG[q.id] = { c: q.c, a: q.a.slice(), e: q.e }; });
const useCap = name => {
  try { return window.claude && typeof window.claude.use === "function" ? window.claude.use(name) : Promise.resolve(null); }
  catch (e) { return Promise.resolve(null); }
};
let dbApi = null, myId = "", canEdit = false;
let syncTimer = null, syncBusy = false, syncAgain = false, syncWarned = false;
let dashDocs = [], overridden = new Set();
const setDbNote = msg => { const n = $("#dbNote"); if (n) n.textContent = msg; };
function applyOverride(id, data){
  const q = PROBLEMS.find(x => x.id === id), o = ORIG[id];
  if (!q || !o || !data || !Array.isArray(data.a)) return;
  q.c = typeof data.c === "string" ? data.c : o.c;
  q.a = data.a.map(String);
  q.e = typeof data.e === "string" ? data.e : o.e;
}
function restoreOriginal(id){
  const q = PROBLEMS.find(x => x.id === id), o = ORIG[id];
  if (q && o) { q.c = o.c; q.a = o.a.slice(); q.e = o.e; }
}
function queueSync(){
  if (!dbApi || !myId || !store.current) return;
  clearTimeout(syncTimer);
  syncTimer = setTimeout(pushMine, 800);
}
async function pushMine(){
  if (syncBusy) { syncAgain = true; return; }
  const name = store.current, p = name ? store.players[name] : null;
  if (!dbApi || !myId || !p) return;
  const body = {
    name, points: totalPoints(p), stars: totalStars(p), levels: levelsCleared(p),
    solved: Object.keys(p.solved).length, mode: modeOf(), missed: p.missed || {},
    updated: new Date().toISOString()
  };
  syncBusy = true;
  try { await dbApi.collection("results").doc(myId).set(body); }
  catch (e) {
    if (!syncWarned) { syncWarned = true; setDbNote("Your results could not be saved to the shared database from this viewer. Progress stays on this device."); }
  } finally {
    syncBusy = false;
    if (syncAgain) { syncAgain = false; pushMine(); }
  }
}
async function bootDb(){
  const [db, user] = await Promise.all([useCap("db"), useCap("user")]);
  dbApi = db;
  if (user) {
    try { myId = String((await user.id()) || ""); } catch (e) { myId = ""; }
    try { canEdit = !!(await user.canEdit()); } catch (e) { canEdit = false; }
  }
  applyRole();
  if (!db) { setDbNote("The shared database is off in this view. Progress is saved on this device."); return; }
  db.collection("questions").onSnapshot(snap => {
    overridden = new Set();
    snap.docs.forEach(d => { if (d.exists) { overridden.add(d.id); applyOverride(d.id, d.data()); } });
    PROBLEMS.forEach(q => { if (!overridden.has(q.id)) restoreOriginal(q.id); });
    buildPicker();
  }, () => {});
  if (canEdit) {
    $("#interviewBox").hidden = false;
    db.collection("results").onSnapshot(snap => {
      dashDocs = snap.docs.filter(d => d.exists).map(d => d.data());
      if (!$("#interview").hidden) renderDash();
    }, () => setDbNote("Results can be read by editors only. Check the artifact sharing settings."));
  }
  setDbNote(canEdit ? "Shared database connected. Every candidate's results save here." : "Connected. Your results save to the shared database when this viewer is allowed to write.");
  queueSync();
}

/* results dashboard */
function renderDash(){
  const rows = dashDocs.filter(d => d && d.name).sort((a, b) => (b.points || 0) - (a.points || 0) || (b.stars || 0) - (a.stars || 0) || String(a.name).localeCompare(String(b.name)));
  $("#dashRows").innerHTML = rows.length
    ? rows.map((r, i) => `<tr><td class="rank">#${i + 1}</td><td>${esc(r.name)}</td><td><b>${Number(r.points) || 0}</b></td><td>${Number(r.stars) || 0} ★</td><td>${Number(r.levels) || 0} / 10</td><td>${Number(r.solved) || 0} / ${PROBLEMS.length}</td><td>${esc(String(r.updated || "").slice(0, 16).replace("T", " "))}</td></tr>`).join("")
    : `<tr><td colspan="7" class="empty">No results saved yet.</td></tr>`;
  const miss = {};
  rows.forEach(r => Object.entries(r.missed || {}).forEach(([id, n]) => { miss[id] = (miss[id] || 0) + (Number(n) || 0); }));
  const top = Object.entries(miss).sort((a, b) => b[1] - a[1]).slice(0, 10);
  $("#missRows").innerHTML = top.length
    ? top.map(([id, n]) => { const q = PROBLEMS.find(x => x.id === id); return `<tr><td>${esc(id)}</td><td>${n}</td><td><code>${esc(q ? q.c.split("\n")[0] : "")}</code></td></tr>`; }).join("")
    : `<tr><td colspan="3" class="empty">No wrong tries recorded yet.</td></tr>`;
}

/* answer sheet */
function buildSheet(){
  const p = store.current ? store.players[store.current] : null;
  const list = canEdit ? PROBLEMS : PROBLEMS.filter(q => p && p.solved[q.id]);
  if (!list.length) return canEdit ? "" : "No answers are unlocked yet. Solve a question and its answer, with the step-by-step reasons, appears here.";
  const head = canEdit ? `Interviewer copy: all ${PROBLEMS.length} questions` : `${store.current}: ${list.length} of ${PROBLEMS.length} solved`;
  const body = list.map(q => {
    const i = PROBLEMS.indexOf(q);
    const steps = TRACES[q.base || q.id] || [];
    return [
      `${i + 1}. ${q.id}`,
      q.c,
      q.a.length > 1 ? "Expected output, line by line:" : "Expected output:",
      ...q.a.map((a, k) => (q.a.length > 1 ? `  Line ${k + 1}: ` : "  ") + (a === "" ? "(blank line)" : a)),
      "Explanation: " + q.e,
      "Step by step, with the reason for each step:",
      ...(steps.length ? steps.map((s, k) => `  Step ${k + 1}: ${s}`) : ["  No step-by-step trace is recorded for this question."])
    ].join("\n");
  }).join("\n\n");
  return head + "\n\n" + body;
}
$("#sheetCopy").addEventListener("click", async () => {
  const ta = $("#sheetOut");
  try { await navigator.clipboard.writeText(ta.value); toast("Answer sheet copied"); }
  catch (e) { ta.select(); toast("Press Ctrl+C to copy the sheet"); }
});

/* question editor */
function buildPicker(){
  const cur = $("#edPick").value;
  $("#edPick").innerHTML = PROBLEMS.map(q => `<option value="${esc(q.id)}">${esc(q.id)} · ${esc(q.c.split("\n")[0].slice(0, 48))}</option>`).join("");
  if (cur) $("#edPick").value = cur;
}
function fillEditor(id){
  const q = PROBLEMS.find(x => x.id === id);
  if (!q) return;
  $("#edPick").value = id;
  $("#edCode").value = q.c;
  $("#edOut").value = q.a.join("\n");
  $("#edExp").value = q.e;
  $("#edConsole").textContent = "";
  $("#edStatus").textContent = (overridden.has(id) ? "Edited in the shared set" : "Original") + (canEdit ? "" : " · read only");
  $("#edSave").disabled = !canEdit;
  $("#edReset").disabled = !canEdit;
}
$("#edPick").addEventListener("change", () => fillEditor($("#edPick").value));
$("#edSave").addEventListener("click", async () => {
  const id = $("#edPick").value;
  if (!dbApi || !canEdit) { toast("Only editors can save questions"); return; }
  const c = $("#edCode").value.replace(/\s+$/, "");
  const a = $("#edOut").value.replace(/\n$/, "").split("\n");
  const e = $("#edExp").value.trim();
  if (!c.trim() || !e) { toast("Code and explanation cannot be empty"); return; }
  $("#edSave").disabled = true;
  try {
    await dbApi.collection("questions").doc(id).set({ c, a, e, updated: new Date().toISOString() });
    applyOverride(id, { c, a, e });
    overridden.add(id);
    toast("Question saved for every candidate");
  } catch (err) {
    toast("Not saved: " + (err && err.code ? err.code : "unknown error"));
  } finally {
    fillEditor(id);
  }
});
$("#edReset").addEventListener("click", async () => {
  const id = $("#edPick").value;
  if (!dbApi || !canEdit) return;
  try {
    await dbApi.collection("questions").doc(id).delete();
    restoreOriginal(id); overridden.delete(id);
    toast("Original question restored");
  } catch (err) {
    toast("Not restored: " + (err && err.code ? err.code : "unknown error"));
  }
  fillEditor(id);
});
$("#edRun").addEventListener("click", () => {
  const out = $("#edConsole"), src = $("#edCode").value;
  if (!canEval) { out.textContent = "The compiler is not available in this viewer."; return; }
  if (LOOP_RE.test(src)) { out.textContent = "Blocked: endless loops would freeze this page."; return; }
  const lines = runSource(src);
  const expect = $("#edOut").value.replace(/\n$/, "").split("\n");
  const ok = lines.length === expect.length && expect.every((x, i) => norm(x) === norm(lines[i] ?? ""));
  out.textContent = (lines.join("\n") || "(no output)") + "\n\n" + (ok ? "Matches the expected output." : "Does not match the expected output yet.");
});

/* interviewer navigation */
function applyRole(){
  document.querySelectorAll("[data-tab]").forEach(b => { b.style.display = (!canEdit && b.dataset.tab !== "sheet") ? "none" : ""; });
  const title = document.querySelector("#interview .lvl");
  if (title) title.textContent = canEdit ? "Interviewer tools" : "Answer sheet";
}
function setTab(tab){
  if (!canEdit && tab !== "sheet") tab = "sheet";
  document.querySelectorAll("[data-tab]").forEach(b => b.classList.toggle("on", b.dataset.tab === tab));
  document.querySelectorAll("[data-pane]").forEach(s => { s.hidden = s.dataset.pane !== tab; });
  if (tab === "results") renderDash();
  if (tab === "sheet") $("#sheetOut").value = buildSheet();
  if (tab === "editor") fillEditor($("#edPick").value || PROBLEMS[0].id);
}
document.querySelectorAll("[data-tab]").forEach(b => b.addEventListener("click", () => setTab(b.dataset.tab)));
$("#interviewBtn").addEventListener("click", () => { show("interview"); applyRole(); setTab(canEdit ? "results" : "sheet"); });
$("#sheetHomeBtn").addEventListener("click", () => { show("interview"); applyRole(); setTab("sheet"); });
$("#backBtn3").addEventListener("click", () => { show("home"); renderHome(); });

buildPicker();
applyTheme();
syncSoundBtn();
renderHome();
show("home");
bootDb();
showSharedResult();
