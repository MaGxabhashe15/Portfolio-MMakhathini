
// =================================
// DARK AND LIGHT MODE
// =================================

const themeToggle = document.getElementById("theme-toggle");

// Load saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
    document.body.classList.add("light-mode");
}

// Update theme button
function updateButton() {

    if (document.body.classList.contains("light-mode")) {
        themeToggle.textContent = "🌙 Dark Mode";
    } else {
        themeToggle.textContent = "☀️ Light Mode";
    }

}

// Only run if the button exists
if (themeToggle) {

    updateButton();

    themeToggle.addEventListener("click", function() {

        document.body.classList.toggle("light-mode");

        const currentTheme =
            document.body.classList.contains("light-mode")
            ? "light"
            : "dark";

        localStorage.setItem("theme", currentTheme);

        updateButton();

    });

}
