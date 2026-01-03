const API_KEY = "1a052b7fd33786992ee87b1d72c8ec81";

async function convertCurrency() {
  const amount = document.getElementById("amount").value;
  const from = document.getElementById("from").value;
  const to = document.getElementById("to").value;
  const result = document.getElementById("result");

  if (!amount || amount <= 0) {
    result.innerText = "Please enter a valid amount";
    return;
  }

  result.innerText = "Converting...";

  try {
    const res = await fetch(
      `https://api.exchangerate.host/convert?access_key=${API_KEY}&from=${from}&to=${to}&amount=${amount}`
    );
    const data = await res.json();

    if (!data.success) {
      result.innerText = "API error ❌";
      return;
    }

    result.innerText = `${amount} ${from} = ${data.result.toFixed(2)} ${to}`;
  } catch (err) {
    result.innerText = "Conversion failed ❌";
  }
}
