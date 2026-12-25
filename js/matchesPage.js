async function getMatchesPage(mat) {
  let matches = [
    {
      id: 1,
      date: new Date("2026-12-17"),
      time: "74:43",
      teamOne: 'Egypt',
      flagOne: 'https://www.elmersflag.com/wp-content/uploads/2013/08/egypt-flag-600x400.jpg',
      scoreOne: 3,
      scoreTwo: 2,
      flagTwo: 'https://www.elmersflag.com/wp-content/uploads/2013/08/saudi-arabia-flag-600x400.jpg',
      teamTwo: 'Saudi',
    },
    {
      id: 2,
      date: new Date("2026-12-17"),
      time: "74:43",
      teamOne: 'Iraq',
      flagOne: 'https://www.elmersflag.com/wp-content/uploads/2013/08/iraq-flag-600x400.jpg',
      scoreOne: 2,
      scoreTwo: 3,
      flagTwo: 'https://www.elmersflag.com/wp-content/uploads/2013/08/jordan-flag-600x400.jpg',
      teamTwo: 'Jordan',
    },
    {
      id: 3,
      date: new Date("2026-12-17"),
      time: "74:43",
      teamOne: 'Yemen',
      flagOne: 'https://www.elmersflag.com/wp-content/uploads/2013/08/yemen-flag-600x400.jpg',
      scoreOne: 1,
      scoreTwo: 0,
      flagTwo: 'https://www.elmersflag.com/wp-content/uploads/2013/08/kuwait-flag-600x400.jpg',
      teamTwo: 'Kuwait',
    },
    {
      id: 4,
      date: new Date("2026-12-17"),
      time: "74:43",
      teamOne: 'Morocco',
      flagOne: 'https://www.elmersflag.com/wp-content/uploads/2013/08/morocco-flag-600x400.jpg',
      scoreOne: 3,
      scoreTwo: 1,
      flagTwo: 'https://www.elmersflag.com/wp-content/uploads/2013/08/algeria-flag-600x400.jpg',
      teamTwo: 'Algeria',
    },
  ];

  matches.forEach(m => {
    let match = document.createElement('section');
    match.classList.add('text-center');
    match.classList.add('pt-5');
    match.classList.add('px-3');
    match.classList.add('mb-3');
    let matchArticle = `
      <p class="text-success h5">${m.date}</p>
      <div id="live-matchs" class="mt-4 pt-3 rounded bg-light">
          <section class="row">
              <div class="col-4">
                  <label>${m.teamOne}</label>
                  <img class="flag mx-3" src="${m.flagOne}" alt="Red Team">
              </div>
              <div class="col-4">
                  <p>Goals : ${m.scoreOne}:${m.scoreTwo}</p>
                  <p>Time : ${m.time}</p>
                  <p>Date : ${m.date}</p>
              </div>
              <div class="col-4">
                  <img class="flag" src="${m.flagTwo}" alt="Blue Team">
                  <label class="flag mx-3">${m.teamTwo}</label>
              </div>
          </section>
      </div>
      `
  match.innerHTML = matchArticle;
  document.getElementById(mat).appendChild(match);
  })
}
