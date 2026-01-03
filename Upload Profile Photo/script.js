const imageInput = document.getElementById("imageInput");
const previewImg = document.getElementById("previewImg");
const previewText = document.querySelector(".preview-text");

imageInput.addEventListener("change", () => {
  const file = imageInput.files[0];

  if (file) {
    const reader = new FileReader();

    reader.onload = () => {
      previewImg.src = reader.result;
      previewImg.style.display = "block";
      previewText.style.display = "none";
    };

    reader.readAsDataURL(file);
  }
});
