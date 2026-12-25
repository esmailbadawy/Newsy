async function getnews(news) {
<<<<<<< HEAD

  let apiKey = `753afee847910960ef8f86583ff0af06`;
  let apiUrl = `https://gnews.io/api/v4/search?q=${news}&lang=en&apikey=${apiKey}&max=3`;

  let response = await fetch(apiUrl);
  let data = await response.json();
  let articles = data.articles

  console.log(apiUrl);

  /*
=======
>>>>>>> 33eab19 (js assignment)
  let articles = [
    {
      id: 1,
      name: "European soccer's governing body flips sport upside down with boycott of FIFA, future World Cups",
      desc: "The 2030 World Cup may be missing many of soccer's global powerhouses, with UEFA's announcement that it will be boycotting FIFA.",
      date: new Date("2026-12-17 13:25:19"),
      auth: "FoxNews",
      image: "https://a57.foxnews.com/static.foxnews.com/foxnews.com/content/uploads/2026/07/248/140/infantino-sign-boycott.jpg?ve=1&tl=1",
      auth_logo: "https://www.pngall.com/wp-content/uploads/15/Fox-News-Logo-PNG-Clipart-thumb.webp",
    },
    {
      id: 2,
      name: "European soccer's governing body flips sport upside down with boycott of FIFA, future World Cups",
      desc: "The 2030 World Cup may be missing many of soccer's global powerhouses, with UEFA's announcement that it will be boycotting FIFA.",
      date: new Date("2026-12-17 13:25:19"),
      auth: "FoxNews",
      image: "https://a57.foxnews.com/static.foxnews.com/foxnews.com/content/uploads/2026/07/248/140/infantino-sign-boycott.jpg?ve=1&tl=1",
      auth_logo: "https://www.pngall.com/wp-content/uploads/15/Fox-News-Logo-PNG-Clipart-thumb.webp",
    },
    {
      id: 3,
      name: "European soccer's governing body flips sport upside down with boycott of FIFA, future World Cups",
      desc: "The 2030 World Cup may be missing many of soccer's global powerhouses, with UEFA's announcement that it will be boycotting FIFA.",
      date: new Date("2026-12-17 13:25:19"),
      auth: "FoxNews",
      image: "https://a57.foxnews.com/static.foxnews.com/foxnews.com/content/uploads/2026/07/248/140/infantino-sign-boycott.jpg?ve=1&tl=1",
      auth_logo: "https://www.pngall.com/wp-content/uploads/15/Fox-News-Logo-PNG-Clipart-thumb.webp",
    }
  ];
   */

  articles.forEach(a => {

    let secSport = document.createElement("section");
    secSport.classList.add('col-lg-3');
    secSport.classList.add('col-md-6');
    secSport.classList.add('col-sm-12');
    secSport.classList.add('py-4');
    secSport.classList.add('bg-body-secondary');
    secSport.classList.add('rounded');
    secSport.classList.add('me-5');
    secSport.classList.add('cart');

    let article = `
          <a href="sport-contact.html">
              <img src="${a.image}" alt="" class="rounded">
              <h3 class="h3 mt-2 mb-2 ms-2 me">${a.title}</h3>
          </a>
          <p class="my-2">${a.description}</p>
              <hr>
          <div class="row">
              <p class="col-6">${a.publishedAt}</p>
              <img src="https://static.foxnews.com/static/orion/styles/img/fox-news/s/pages/go-watch/fox-news-logo.svg" alt="" class="auth_img">
              <p class="col-2">${a.source.name}</p>
      `;

    secSport.innerHTML = article;
    document.getElementById(news).appendChild(secSport);

    })
};
