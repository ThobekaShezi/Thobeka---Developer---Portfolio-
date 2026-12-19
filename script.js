console.log("Welcome to Thobeka's Portfolio!");

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}
