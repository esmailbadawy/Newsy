async function getMatches(mat) {
<<<<<<< HEAD
=======
  let matches = [
    {
      id: 1,
      teamOne: 'Egypt',
      flagOne: 'https://www.elmersflag.com/wp-content/uploads/2013/08/egypt-flag-600x400.jpg',
      scoreOne: 3,
      scoreTwo: 2,
      flagTwo: 'https://www.elmersflag.com/wp-content/uploads/2013/08/saudi-arabia-flag-600x400.jpg',
      teamTwo: 'Saudi',
    },
    {
      id: 2,
      teamOne: 'Iraq',
      flagOne: 'https://www.elmersflag.com/wp-content/uploads/2013/08/iraq-flag-600x400.jpg',
      scoreOne: 2,
      scoreTwo: 3,
      flagTwo: 'https://www.elmersflag.com/wp-content/uploads/2013/08/jordan-flag-600x400.jpg',
      teamTwo: 'Jordan',
    },
    {
      id: 3,
      teamOne: 'Yemen',
      flagOne: 'https://www.elmersflag.com/wp-content/uploads/2013/08/yemen-flag-600x400.jpg',
      scoreOne: 1,
      scoreTwo: 0,
      flagTwo: 'https://www.elmersflag.com/wp-content/uploads/2013/08/kuwait-flag-600x400.jpg',
      teamTwo: 'Kuwait',
    },
    {
      id: 4,
      teamOne: 'Morocco',
      flagOne: 'https://www.elmersflag.com/wp-content/uploads/2013/08/morocco-flag-600x400.jpg',
      scoreOne: 3,
      scoreTwo: 1,
      flagTwo: 'https://www.elmersflag.com/wp-content/uploads/2013/08/algeria-flag-600x400.jpg',
      teamTwo: 'Algeria',
    },
  ];
>>>>>>> 33eab19 (js assignment)

  let apiKey = `04887541791575c4e565c94fd375d4a43be7b5a553990577b51cbb091de4971b`;
  //   let apiUrl = `https://apiv2.allsportsapi.com/football/?met=Leagues&APIkey=${apiKey}&countryId&teamId`

  //   console.log(apiUrl)
  //   // let matches = [
  //   //   {
  //   //     id: 1,
  //   //     teamOne: 'Egypt',
  //   //     flagOne: 'https://www.elmersflag.com/wp-content/uploads/2013/08/egypt-flag-600x400.jpg',
  //   //     scoreOne: 3,
  //   //     scoreTwo: 2,
  //   //     flagTwo: 'https://www.elmersflag.com/wp-content/uploads/2013/08/saudi-arabia-flag-600x400.jpg',
  //   //     teamTwo: 'Saudi',
  //   //   },
  //   //   {
  //   //     id: 2,
  //   //     teamOne: 'Iraq',
  //   //     flagOne: 'https://www.elmersflag.com/wp-content/uploads/2013/08/iraq-flag-600x400.jpg',
  //   //     scoreOne: 2,
  //   //     scoreTwo: 3,
  //   //     flagTwo: 'https://www.elmersflag.com/wp-content/uploads/2013/08/jordan-flag-600x400.jpg',
  //   //     teamTwo: 'Jordan',
  //   //   },
  //   //   {
  //   //     id: 3,
  //   //     teamOne: 'Yemen',
  //   //     flagOne: 'https://www.elmersflag.com/wp-content/uploads/2013/08/yemen-flag-600x400.jpg',
  //   //     scoreOne: 1,
  //   //     scoreTwo: 0,
  //   //     flagTwo: 'https://www.elmersflag.com/wp-content/uploads/2013/08/kuwait-flag-600x400.jpg',
  //   //     teamTwo: 'Kuwait',
  //   //   },
  //   //   {
  //   //     id: 4,
  //   //     teamOne: 'Morocco',
  //   //     flagOne: 'https://www.elmersflag.com/wp-content/uploads/2013/08/morocco-flag-600x400.jpg',
  //   //     scoreOne: 3,
  //   //     scoreTwo: 1,
  //   //     flagTwo: 'https://www.elmersflag.com/wp-content/uploads/2013/08/algeria-flag-600x400.jpg',
  //   //     teamTwo: 'Algeria',
  //   //   },
  //   // ];

  //   matches.forEach(m => {
  //     let match = document.createElement('section');
  //     match.classList.add('row');
  //     match.classList.add('mb-4');
  //     let matchArticle = `
  //       <p class="col-3">${m.teamOne}</p>
  //         <img class="col-2 flag" src="${m.flagOne}" alt="Red Team">
  //         <p class="col-2">${m.scoreOne}:${m.scoreTwo}</p>
  //         <img class="col-2 flag" src="${m.flagTwo}" alt="Blue Team">
  //         <p class="col-3" col-4>${m.teamTwo}</p>
  //       `
  //   match.innerHTML = matchArticle;
  //   document.getElementById(mat).appendChild(match);
  //   })
  // }




  const res = await fetch(`https://apiv2.allsportsapi.com/football/?met=Livescore&APIkey=${apiKey}`);


  console.log(res);
}
