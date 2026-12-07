
// Greeting based on current time
const hour = new Date().getHours();

let greeting = "Good evening";

if (hour < 12) {
    greeting = "Good morning";
} else if (hour < 17) {
    greeting = "Good afternoon";
}

document.getElementById("greeting").textContent =
    greeting + ", I am Praveena!";

// Dark mode
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    themeBtn.textContent =
        document.body.classList.contains("dark") ? "Light" : "Dark";
});

// Contact form
document.getElementById("contactForm").addEventListener("submit", function (event) {
    event.preventDefault();

    document.getElementById("formMessage").textContent =
        "Thank you! Your message has been entered.";

    this.reset();
});

// Automatic footer year
document.getElementById("year").textContent =
    new Date().getFullYear();

console.log("Portfolio website loaded successfully!");
