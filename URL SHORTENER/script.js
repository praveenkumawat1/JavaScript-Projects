const input = document.getElementById("urlInput");
const resultBox = document.getElementById("resultBox");
const shortUrlText = document.getElementById("shortUrl");

async function shortenURL() {
  const longUrl = input.value.trim();

  if (!longUrl) {
    alert("Please enter a valid URL");
    return;
  }

  try {
    const res = await fetch(
      `https://tinyurl.com/api-create.php?url=${encodeURIComponent(longUrl)}`
    );

    const shortUrl = await res.text();

    shortUrlText.textContent = shortUrl;
    resultBox.style.display = "block";
  } catch (err) {
    alert("API error. Please try again later.");
  }
}

function copyURL() {
  navigator.clipboard.writeText(shortUrlText.textContent);
  alert("Short URL copied!");
}
