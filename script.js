const clickBtn = document.getElementById("clickBtn");
const textInput = document.getElementById("textInput");
const output = document.getElementById("output");
const form = document.getElementById("myForm");

clickBtn.addEventListener("click", function () {
    output.textContent = "Button was clicked!";
});

textInput.addEventListener("input", function () {
    output.textContent = "Typing: " + textInput.value;
});

textInput.addEventListener("change", function () {
    output.textContent = "Final value: " + textInput.value;
});

form.addEventListener("submit", function (event) {
    event.preventDefault();
    output.textContent = "Form submitted!";
});

textInput.addEventListener("keyup", function (event) {
    output.textContent = "Last key: " + event.key;
});

clickBtn.addEventListener("mouseover", function () {
    output.textContent = "Mouse is over button";
});

clickBtn.addEventListener("mouseout", function () {
    output.textContent = "Mouse left button";
});

textInput.addEventListener("focus", function () {
    textInput.style.backgroundColor = "pink";
});

textInput.addEventListener("blur", function () {
    textInput.style.backgroundColor = "white";
});