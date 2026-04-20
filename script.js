let count = 0;

const button = document.getElementById("btn");
const warning = document.getElementById("warning");

button.addEventListener("click", function () {
    count++;

    if (count >= 3) {
        button.disabled = true;
        warning.style.display = "block";
    }
});