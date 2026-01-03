const copyBtn = document.getElementById("copyBtn");
const text = document.getElementById("text");

copyBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(text.value);

  copyBtn.textContent = "Copied ✓";
  copyBtn.classList.add("copied");

  setTimeout(() => {
    copyBtn.textContent = "Copy";
    copyBtn.classList.remove("copied");
  }, 2000);
});
