// Part 1: Variable Declarations and Conditionals
let name = "Student";
let age = 20;
let isEnrolled = true;

// Conditional Example
if (isEnrolled && age >= 18) {
    console.log(`${name} is enrolled and an adult.`);
} else {
    console.log(`${name} is not eligible or not enrolled.`);
}

// Part 2: Custom Functions
function greetUser(userName) {
    // DOM Interaction 1: Update output div
    document.getElementById("output").textContent = `Hello, ${userName}!`;
}

function calculateSquare(num) {
    return num * num;
}

// Part 3: Loop Examples
// Loop 1: For loop
for (let i = 1; i <= 5; i++) {
    console.log(`Number: ${i}`);
}

// Loop 2: Array forEach
const fruits = ["Apple", "Banana", "Cherry"];
fruits.forEach(function(fruit) {
    // DOM Interaction 2: Add items to list
    let li = document.createElement("li");
    li.textContent = fruit;
    document.getElementById("list").appendChild(li);
});

// Part 4: DOM Interactions
// DOM Interaction 3: Button click event
document.getElementById("greet-btn").addEventListener("click", function() {
    greetUser(name);
    // Also show a calculation
    let square = calculateSquare(age);
    document.getElementById("output").textContent += ` Your age squared is ${square}.`;
});

// Additional: Change title color on click
document.getElementById("main-title").addEventListener("click", function() {
    this.style.color = "#e22a7a";
});