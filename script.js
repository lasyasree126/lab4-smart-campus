
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {

    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    if (currentTheme === "dark") {
        document.documentElement.setAttribute("data-theme", "light");
        themeBtn.textContent = "🌙 Dark Mode";
    } else {
        document.documentElement.setAttribute("data-theme", "dark");
        themeBtn.textContent = "☀️ Light Mode";
    }

});
