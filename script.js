// PART 1: JavaScript Basics (Variables, Conditionals)
function checkAge() {
    let age = prompt("Enter your age:");
    age = Number(age);

    if (age >= 18) {
        document.getElementById("basic-output").textContent = "You are eligible!";
    } else {
        document.getElementById("basic-output").textContent = "You are not eligible yet.";
    }
    }

    // PART 2: Functions (Reusable Blocks)
    function calculateTotal(a, b) {
    return a + b;
    }

    function showTotal() {
    const n1 = Number(document.getElementById("num1").value);
    const n2 = Number(document.getElementById("num2").value);
    const total = calculateTotal(n1, n2);
    document.getElementById("total-output").textContent = `Total: ${total}`;
    }

    // PART 3: Loops (for, while)
    function countDown() {
    let output = "";
    for (let i = 5; i >= 1; i--) {
        output += i + " ";
    }
    document.getElementById("countdown").textContent = `Countdown: ${output}`;
    }

    // PART 4: DOM Manipulation
    const toggleBtn = document.getElementById("toggle-btn");
    const message = document.getElementById("message");

    toggleBtn.addEventListener("click", () => {
    message.classList.toggle("hidden"); // toggles visibility
    });

    // Extra DOM interaction example
    document.body.style.transition = "background 0.5s";
    toggleBtn.addEventListener("mouseover", () => {
    document.body.style.background = "#e0f7fa";
    });
    toggleBtn.addEventListener("mouseout", () => {
    document.body.style.background = "#f4f4f9";
    });
