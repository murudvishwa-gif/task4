// ==========================
// 🟢 Section 1: Basic Functions
// ==========================

// 1
function hello() {
    console.log("Hello World");
}
hello();

// 2
function welcome(name) {
    console.log(`Welcome ${name}`);
}
welcome("John");

// 3
function add(a, b) {
    return a + b;
}
console.log(add(2, 3));

// 4
function evenOdd(num) {
    return num % 2 === 0 ? "Even" : "Odd";
}
console.log(evenOdd(5));

// 5
function square(n) {
    return n * n;
}
console.log(square(4));

// 6
function largest(a, b, c) {
    return Math.max(a, b, c);
}
console.log(largest(10, 5, 8));

// 7
function personAge(age = 18) {
    console.log(age);
}
personAge();
personAge(25);

// 8
function fullName(first, last) {
    return first + " " + last;
}
console.log(fullName("John", "Doe"));


// ==========================
// 🟢 Section 2: Return & Scope
// ==========================

// 9
function multiply(a, b, c) {
    return a * b * c;
}
console.log(multiply(2, 3, 4));

// 10
function scopeDemo() {
    var a = 10;
    let b = 20;
    const c = 30;
    console.log(a, b, c);
}
scopeDemo();

// 11
function outer() {
    function inner() {
        console.log("Nested function");
    }
    inner();
}
outer();

// 12
var globalVar = "I am global";
function showGlobal() {
    console.log(globalVar);
}
showGlobal();

// 13
{
    let x = 5;
}
// console.log(x); // Error (uncomment to see)

// 14
console.log(hoistVar);
var hoistVar = 10;

// console.log(hoistLet); // Error
let hoistLet = 20;


// ==========================
// 🟢 Section 3: Function Types
// ==========================

// 15 (Anonymous)
let anon = function() {
    console.log("Anonymous Function");
};
anon();

// 16 (Arrow)
const arrowFunc = () => {
    console.log("Arrow Function");
};
arrowFunc();

// 17
const singleLine = x => x * 2;
console.log(singleLine(5));

// 18
const expr = function() {
    console.log("Function Expression");
};
expr();

// 19
const obj = {
    name: "JS",
    normal: function() {
        console.log(this.name);
    },
    arrow: () => {
        console.log(this.name);
    }
};
obj.normal();
obj.arrow();

// 20 (IIFE)
(function() {
    console.log("Executed immediately");
})();


// ==========================
// 🟢 Section 4: Callback & HOF
// ==========================

// 21
function execute(fn) {
    fn();
}
execute(() => console.log("Callback executed"));

// 22
function calculator(a, b, operation) {
    return operation(a, b);
}
const addFn = (a, b) => a + b;
console.log(calculator(5, 3, addFn));

// 23
function customMessage(fn) {
    console.log("Message:");
    fn();
}
customMessage(() => console.log("Hello from callback"));

// 24
function delay(fn) {
    setTimeout(fn, 1000);
}
delay(() => console.log("Delayed execution"));

// 25
function customMap(arr, callback) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        result.push(callback(arr[i]));
    }
    return result;
}
console.log(customMap([1,2,3], x => x * 2));


// ==========================
// 🟢 Section 5: Currying
// ==========================

// 26
const addCurry = a => b => c => a + b + c;
console.log(addCurry(1)(2)(3));

// 27
const multiplyCurry = a => b => c => a * b * c;
console.log(multiplyCurry(2)(3)(4));

// 28
const greet = a => b => c => `${a} ${b}, ${c}`;
console.log(greet("Hello")("John")("Good Morning"));


// ==========================
// 🟢 Section 6: Generator
// ==========================

// 29
function* gen() {
    yield "Message 1";
    yield "Message 2";
    yield "Message 3";
}
const g = gen();
console.log(g.next().value);

// 30
for (let msg of gen()) {
    console.log(msg);
}

// 31
function* infinite() {
    let i = 1;
    while (true) {
        yield i++;
    }
}
const inf = infinite();
console.log(inf.next().value);


// ==========================
// 🟢 Section 7: Spread
// ==========================

// 32
let arr1 = [1,2];
let arr2 = [3,4];
console.log([...arr1, ...arr2]);

// 33
let obj1 = {name:"John", age:20};
let obj2 = {...obj1, age:25};
console.log(obj2);

// 34
console.log([...arr1, ...arr2, 5, 6]);


// ==========================
// 🟢 Section 8: Rest
// ==========================

// 35
function sum(...nums) {
    return nums.reduce((a,b) => a+b, 0);
}
console.log(sum(1,2,3,4));

// 36
function restDemo(...args) {
    console.log(args);
}
restDemo(1,2,3);

// 37
function max(...nums) {
    return Math.max(...nums);
}
console.log(max(10,20,5));


// ==========================
// 🟢 Section 9: Switch
// ==========================

// 38
function dayName(day) {
    switch(day) {
        case 1: return "Monday";
        case 2: return "Tuesday";
        case 3: return "Wednesday";
        default: return "Invalid";
    }
}
console.log(dayName(2));

// 39
function calc(a, b, op) {
    switch(op) {
        case "+": return a + b;
        case "-": return a - b;
        case "*": return a * b;
        case "/": return a / b;
    }
}
console.log(calc(10,5,"*"));

// 40
function grade(marks) {
    if (marks >= 90) return "A";
    else if (marks >= 75) return "B";
    else if (marks >= 50) return "C";
    else return "Fail";
}
console.log(grade(80));