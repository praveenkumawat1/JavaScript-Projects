const input = document.getElementById("inputText");
const outputBox = document.getElementById("outputBox");
const outputText = document.getElementById("outputText");

function showOutput(text) {
  outputText.textContent = text;
  outputBox.style.display = "block";
}

function toUpper() {
  showOutput(input.value.toUpperCase());
}

function toLower() {
  showOutput(input.value.toLowerCase());
}

function toTitle() {
  const title = input.value
    .toLowerCase()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
  showOutput(title);
}

function toSnake() {
  const snake = input.value.toLowerCase().trim().replace(/\s+/g, "_");
  showOutput(snake);
}

function copyText() {
  navigator.clipboard.writeText(outputText.textContent);
  alert("Copied!");
}


// hello_this_is_a_javascript_class_today_classs_is_a_good