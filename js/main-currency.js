async function getCurrency(curr) {

    let matches = [
    {
      id: 1,
      name: 'USD',
      price: 53.85,
    },
    {
      id: 2,
      name: 'EUR',
      price: 54.82,
    },
    {
      id: 3,
      name: 'SAR',
      price: 13.45,
    },
  ]

  matches.forEach(c => {
  let curren = document.createElement("section");
    curren.classList.add('row');
    curren.innerHTML =
    `
      <p class="col-6">${c.name}</p>
      <p class="col-6">${c.price}</p>
    `;
    document.getElementById('currency').appendChild(curren)
  })
 }
