// Section 1- Functions //

// 1. greetUser(name)

function greetUser(name) {
    console.log(`Welcome to Stackly, ${name}`);
}
greetUser("Rakesh");


// 2. calculateSalary

function calculateSalary(basic, bonus) {
    return basic + bonus;
}

console.log(calculateSalary(30000, 5000));

// 3. checkEvenOdd

function checkEvenOdd(num) {
    return num % 2 === 0 ? "Even" : "Odd";
}

console.log(checkEvenOdd(7));

// 4. findMax

function findMax(a,b,c) {
    return Math.max(a,b,c);
}

console.log(findMax(10,50,30));

// 5. calculateGST

function calculateGST(price) {
    return price + (price * 0.18);
}

console.log(calculateGST(1000));

// 6. login

function login(username,password) {
    if(username === "admin" && password === "1234") {
        console.log("Login Successful");
    } else {
        console.log("Invalid Credentials");
    }
}

login("admin","1234");


// Default Parameters //

// 1. createEmployee

function createEmployee(name, role = "Trainee") {
    console.log(`Name: ${name}, Role: ${role}`)
}

createEmployee("Rakesh");


// 2. calculateDiscount

function calculateDiscount(price, discount = 10) {
    return price - (price * discount/100);
}
console.log(calculateDiscount(1000));

// 3. orderFood

function orderFood(item, quantity = 1) {
    console.log(`Item: ${item}, Quantity: ${quantity}`);
}

orderFood("Burger");


// Scope //

// 1. Access global variable

var company = "Stackly";

function showCompany() {
    console.log(company);
}

showCompany();

// 2. var vs let vs const

if(true) {
    var a = 10;
    let b = 20;
    const c = 30;
} 
console.log(a); // works
// console.log(b); // error
// console.log(c); //error


// 3. Function scope

function testScope() {
    let message = "Hello";
    console.log(message);
}
testScope();
// console.log(message); //error


// Hoisting //

// 1. var hoisting

console.log(x);
var x = 10;

// 2. Function hoisting

sayHello();

function sayHello() {
    console.log("Hello!");
}

// Function Types //

// 1. Named function

function example() {
    console.log("Named Function Example");
}

example();

// 2. Anonymous function

let multiplyTwoNumbers = function(a,b) {
    return a*b;
}
console.log(multiplyTwoNumbers(5,4));

// 3. Arrow function

const square = (num) => num * num;

console.log(square(6));




// Call back & Higher Order Functions //

// 1. processData

function processData(callback) {
    callback();
}
processData(function(){
console.log("Processing complete");
});

// 2. calculate with callback

function calculate(a,b,operation) {
    return operation(a,b);
}
function add(x,y) {
    return x+y;
}
console.log(calculate(5,3,add));

// 3. Task Completed callback

function calculation(num, callback) {
console.log(num * 2);
callback();
}

function done() {
    console.log("Task Completed");
}
calculation(10, done);

// User data callback


function getUserData(callback) {
    let user = {name: "Rakesh", role: "Developer"};
    callback(user);
}

getUserData(function(data){
    console.log(data);
});

// Currying //

// 1. add(a)(b)(c)

function addCurried(a) {
    return function(b) {
        return function(c) {
            return a + b + c;
        };
    };
}
console.log(addCurried(1)(2)(3));

// 2. multiply(a)(b)(c)

const multiply = a => b => c => a*b*c;

console.log(multiply(2)(3)(4));


// IIFE (Immediately Invoked Function Expression) //

// 1. Website Loaded 

(function(){
    console.log("Website Loaded");
})();


// 2. Discount calculation

(function(price){
    let finalPrice = price - price*0.10;
    console.log(finalPrice);
})(1000);


// Generator Functions //

// 1. Random coupons

function* coupons() {
    yield "DISC10";
    yield "DISC20";
    yield "DISC30";
}

let gen = coupons();

console.log(gen.next().value);
console.log(gen.next().value);
console.log(gen.next().value);

// 2. Motivational messages

function* motivate() {
    yield "Keep Coding!";
    yield "Practice daily!";
    yield "Never Give Up!";
}

const msg = motivate();

console.log(msg.next().value);
console.log(msg.next().value);
console.log(msg.next().value);


// Spread Operator //

// 1. Merge arrays

let arrA = [1,2,3];
let arrB = [4,5,6];

let merged = [...arrA, ...arrB];

console.log(merged);

// 2. Colne array 
 
let arr = [10,20,30];
let clone = [...arr];

console.log(clone);

//3. Merge objects

let obj1 = {name: "Rakesh"};
let obj2 = {role: "Developer"};

let mergedObj = {...obj1, ...obj2};

console.log(mergedObj);


// Rest Operator //

// 1. sumAll

function sumAll(...numbers) {
    return numbers.reduce((sum,n) => sum+n,0);
}

console.log(sumAll(1,2,3,4,5));

// 2. First argument + rest

function showArgs(first,...rest) {
    console.log("First:", first);
    console.log("Rest:", rest);
}

console.log(showArgs(10,20,30,40));

// 3. Total bill

function totalBill(...prices) {
    return prices.reduce((sum,p) => sum+p,0);
}

console.log(totalBill(100,200,300));



// Destructing //

// 1. Array destructing

let [p,q,r,s] = [10,20,30,40];

console.log(p,q,r,s);

// 2.Object destructing

let {name1, role, salary} = {
    name1:"Rakesh",
    role:"Developer",
    salary:40000
};

console.log(name1, role, salary);

// 3. First & last element


let arr1 = [10,20,30,40];

let [first,,,last] = arr1;

console.log(first,last);

// 4. Nested array


let [u,y,[z,w]] = [1,2,[3,4]];

console.log(u,y,z,w);


// Array Manipulation //

// 1. push,pop,shift,unshift

let arr2 = [1,2,3,4,5];

arr2.push(6);
arr2.pop();
arr2.shift();
arr2.unshift(0);

console.log(arr2);

// 2. splice()

let arr3 = [1,2,3,40,50,6];
arr3.splice(3,2,4,5);

console.log(arr3);