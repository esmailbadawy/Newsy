async function getCurrency(curr) {
<<<<<<< HEAD
  let apiKey = `cur_live_FrcBu3hnfGoShvH1ovCfcztPWvAAzh2PjDeWgTFS`;
  let apiUrl = `https://api.currencyapi.com/v3/latest?base_currency=${curr}&currencies=EGP&apikey=${apiKey}`;
=======
  let curr_ency = [
    {
      id: 1,
      name: "USD",
      price: "53.87",
    },
    {
      id: 2,
      name: "SAR",
      price: "14.36",
    },
    {
      id: 3,
      name: "EUR",
      price: "56.42",
    },
    {
      id: 4,
      name: "Gold",
      price: "6,695",
    },
  ];
>>>>>>> 33eab19 (js assignment)

  let response = await fetch(apiUrl);
  let data = await response.json();
  let rate = data.data.EGP.value;
  console.log(apiUrl);

  let curren = document.createElement("section");
    curren.classList.add('row');
    curren.innerHTML =
    `
      <p class="col-6">${curr.toUpperCase()}</p>
      <p class="col-6">${rate.toFixed(2)}</p>
    `;
    document.getElementById('currency').appendChild(curren)
 }
