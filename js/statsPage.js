async function getGaols(gaolls) {
  let gaols = [
    {
      id: 1,
      name: `Ahmed`,
      gaols: 5,
    },
    {
      id: 2,
      name: `Mohamed`,
      gaols: 2,
    },
    {
      id: 3,
      name: `Ali`,
      gaols: 4,
    },
    {
      id: 4,
      name: `Khaled`,
      gaols: 1,
    },
    {
      id: 5,
      name: `Belal`,
      gaols: 3,
    },
  ];

  gaols.forEach(s => {
    let gaol = document.createElement('tbody');
    let gaolArticle = `
      <tr>
          <td>${s.id}</td>
          <td>${s.name}</td>
          <td>${s.gaols}</td>
      </tr>
      `
    gaol.innerHTML = gaolArticle;
    document.getElementById(gaolls).appendChild(gaol);
  })
}

async function getYellowCard(yelllo) {
  let yellows = [
    {
      id: 1,
      name: `Helal`,
      ycards: 1,
    },
    {
      id: 2,
      name: `Amr`,
      ycards: 1,
    },
    {
      id: 3,
      name: `Hany`,
      ycards: 2,
    },
  ];

  yellows.forEach(s => {
    let yellow = document.createElement('tbody');
    let yellowArticle = `
      <tr>
          <td>${s.id}</td>
          <td>${s.name}</td>
          <td>${s.ycards}</td>
      </tr>
      `
    yellow.innerHTML = yellowArticle;
    document.getElementById(yelllo).appendChild(yellow);
  })
}

async function getRedCard(redds) {
  let reds = [
    {
      id: 1,
      name: `Hany`,
      rcards: 1,
    },
  ];

  reds.forEach(s => {
    let red = document.createElement('tbody');
    let redArticle = `
      <tr>
          <td>${s.id}</td>
          <td>${s.name}</td>
          <td>${s.rcards}</td>
      </tr>
      `
  red.innerHTML = redArticle;
  document.getElementById(redds).appendChild(red);
  })
}
