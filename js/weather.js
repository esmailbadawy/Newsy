async function getDeg(degrees) {
  let dgre = [
    {
      id: 1,
      img: "https://i.pinimg.com/736x/88/84/b1/8884b1e33ea932b20aa7213fd9c73b02.jpg",
      deg: 15,
      city : "Minia",
    }
  ];
  dgre.forEach (dgre => {

    let secDeg = document.createElement("section");
    let degArticle = `
      <img src="${dgre.img}" class="weather w-50" title="" alt="">
        <h3><span>${dgre.deg}</span>&deg C</h3>
        <h3>${dgre.city}</h3>
        `
  secDeg.innerHTML = degArticle;
  document.getElementById(degrees).appendChild(secDeg)
  })
}
