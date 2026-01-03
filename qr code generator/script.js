const qrBox = document.getElementById("qrBox");
const input = document.getElementById("qrInput");
const downloadBtn = document.getElementById("download");
let qrImg;

function generateQR() {
  const text = input.value.trim();
  if (!text) {
    alert("Please enter some text or URL");
    return;
  }

  const url = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(
    text
  )}`;

  qrBox.innerHTML = "";
  qrImg = document.createElement("img");
  qrImg.src = url;
  qrBox.appendChild(qrImg);

  downloadBtn.style.display = "block";
}

function downloadQR() {
  const link = document.createElement("a");
  link.href = qrImg.src;
  link.download = "qr-code.png";
  link.click();
}
