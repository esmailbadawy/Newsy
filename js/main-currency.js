function getCurrency(curr) {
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

  curr_ency.forEach(c => {
    let curren = document.createElement("section");
    curren.classList.add('row');
    let crncy = `
          <p class="col-6">${c.name}</p>
          <p class="col-6">${c.price}</p>
          `;
    curren.innerHTML = crncy;
    document.getElementById(curr).appendChild(curren)
  })
}
