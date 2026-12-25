async function getMore(mo) {
  let arti = [
    {
      id: 0,
      name: `European soccer's governing body flips sport upside down with boycott of FIFA, future World Cups`,
      dec: `The 2030 World Cup may be missing many of soccer's global powerhouses, with UEFA's announcement that it will be boycotting FIFA.`,
      date: new Date("2026-12-17 13:25:19"),
      image: "https://a57.foxnews.com/static.foxnews.com/foxnews.com/content/uploads/2026/07/248/140/infantino-sign-boycott.jpg?ve=1&tl=1",
    },
    {
      id: 1,
      name: `European soccer's governing body flips sport upside down with boycott of FIFA, future World Cups`,
      dec: `The 2030 World Cup may be missing many of soccer's global powerhouses, with UEFA's announcement that it will be boycotting FIFA.`,
      date: new Date("2026-12-17 13:25:19"),
      image: "https://a57.foxnews.com/static.foxnews.com/foxnews.com/content/uploads/2026/07/248/140/infantino-sign-boycott.jpg?ve=1&tl=1",
    },
    {
      id: 2,
      name: `European soccer's governing body flips sport upside down with boycott of FIFA, future World Cups`,
      dec: `The 2030 World Cup may be missing many of soccer's global powerhouses, with UEFA's announcement that it will be boycotting FIFA.`,
      date: new Date("2026-12-17 13:25:19"),
      image: "https://a57.foxnews.com/static.foxnews.com/foxnews.com/content/uploads/2026/07/248/140/infantino-sign-boycott.jpg?ve=1&tl=1",
    },
    {
      id: 3,
      name: `European soccer's governing body flips sport upside down with boycott of FIFA, future World Cups`,
      dec: `The 2030 World Cup may be missing many of soccer's global powerhouses, with UEFA's announcement that it will be boycotting FIFA.`,
      date: new Date("2026-12-17 13:25:19"),
      image: "https://a57.foxnews.com/static.foxnews.com/foxnews.com/content/uploads/2026/07/248/140/infantino-sign-boycott.jpg?ve=1&tl=1",
    },
    {
      id: 4,
      name: `European soccer's governing body flips sport upside down with boycott of FIFA, future World Cups`,
      dec: `The 2030 World Cup may be missing many of soccer's global powerhouses, with UEFA's announcement that it will be boycotting FIFA.`,
      date: new Date("2026-12-17 13:25:19"),
      image: "https://a57.foxnews.com/static.foxnews.com/foxnews.com/content/uploads/2026/07/248/140/infantino-sign-boycott.jpg?ve=1&tl=1",
    },
  ];

  arti.forEach(m => {
    let artMore = document.createElement("article");
    artMore.classList.add("mx-4");
    artMore.classList.add("my-3");
    artMore.classList.add("rounded");
    artM = `
      <div class="row bg-body-secondary py-3 rounded">
        <img src="${m.image}" alt="" class="col-3">
        <div class="col-9">
          <a href="sport-contact.html">
             	<h3>${m.name}</h3>
          </a>
          <p>${m.date}</p>
        	<p>${m.dec}</p>
          <p>Category : <span class="text-primary"><i class="fa-solid fa-futbol"></i> Sports</span></p>
        </div>
      </div>
      `;
    artMore.innerHTML = artM
    document.getElementById(mo).appendChild(artMore);
  });

};
