
/* =========================================
   TECHBRIDGE THEME SWITCHER
========================================= */

const themeButtons = document.querySelectorAll(".theme-toggle");

const savedTheme = localStorage.getItem("techbridgeTheme");
const preferredTheme = savedTheme || "light";

// Apply the saved theme
document.documentElement.setAttribute("data-theme", preferredTheme);

// Update the theme button icon and accessibility label
function updateThemeButton(theme) {
    themeButtons.forEach(function (button) {
        const icon = button.querySelector(".theme-icon");
        const isDark = theme === "dark";

        if (icon) {
            icon.textContent = isDark ? "☀️" : "🌙";
        }

        button.setAttribute(
            "aria-label",
            isDark ? "Switch to light mode" : "Switch to dark mode"
        );
    });
}

// Set the correct icon on page load
updateThemeButton(preferredTheme);

// Handle theme switching
themeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const currentTheme =
            document.documentElement.getAttribute("data-theme") || "light";

        const nextTheme = currentTheme === "dark" ? "light" : "dark";

        document.documentElement.setAttribute("data-theme", nextTheme);

        localStorage.setItem("techbridgeTheme", nextTheme);

        updateThemeButton(nextTheme);
    });
});
