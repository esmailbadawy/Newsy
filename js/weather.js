async function getDeg(degrees) {
<<<<<<< HEAD

  let apiKey = `efe16dfc9550483184d93130262212`
  let apiCity =`Minia`
  let apiUrl = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${apiCity}`
  console.log(apiUrl);

  let response = await fetch(apiUrl);
  let data = await response.json();


  // let dgre = [
  //   {
  //     id: 1,
  //     img: "https://i.pinimg.com/736x/88/84/b1/8884b1e33ea932b20aa7213fd9c73b02.jpg",
  //     deg: 15,
  //     city : "Minia",
  //   }
  // ];
=======
  let dgre = [
    {
      id: 1,
      img: "https://i.pinimg.com/736x/88/84/b1/8884b1e33ea932b20aa7213fd9c73b02.jpg",
      deg: 15,
      city : "Minia",
    }
  ];
>>>>>>> 33eab19 (js assignment)

    let secDeg = document.createElement("section");
    let degArticle = `
      <img src="https://${data.current.condition.icon}" class="weather w-50" title="${data.current.condition.text}" alt="${data.current.condition.text}">
        <h3><span>${data.current.temp_c}</span>&deg C</h3>
        <h3>${data.location.name}</h3>
        `
  secDeg.innerHTML = degArticle;
  document.getElementById(degrees).appendChild(secDeg)
  // dgre.forEach(d => {
  // })
}
