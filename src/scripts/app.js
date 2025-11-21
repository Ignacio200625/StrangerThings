import {
  getCharacters,
  getCharacterById,
  getEpisodeById,
  rateEpisode,
} from "./api.js";

const app = document.getElementById("characters");
const searchInput = document.createElement("input");

export async function renderCharacterList(name) {
  app.innerHTML = "<p>Loading characters...</p>";

  try {
    const characters = await getCharacters(name);
    app.innerHTML = `
      <div class="row w-100">
     
        ${characters
          .map(
            (c) => `
          <div class="col-25 h-100 mb-10">
          <div class=" card character-card h-100" data-id="${c._id}">
            <img src="${c.photo}" alt="${c.name}" class="w-100" />
            <h3>${c.name}</h3>
            <p>${c.born}</p>
          </div>
          </div>
          

        `
          )
          .join("")}
      </div>
    `;

    // Add click listeners for character cards
    document.querySelectorAll(".character-card").forEach((card) => {
      card.addEventListener("click", () => {
        const id = card.dataset.id;
        // navigate to the link of the character
        history.pushState({ view: "character", id }, "", `#character-${id}`);
        renderCharacterDetail(id);
      });
    });
  } catch (error) {
    console.error(error);
    app.innerHTML = `<p>No characters found.</p>`;
  }
}

export async function renderCharacterDetail(id) {
  app.innerHTML = "<p>Loading character...</p>";

  const character = await getCharacterById(id);
  console.log(character);
  console.log(character.id);

  app.innerHTML = `
    <div class="character-detail">
      <button id="backBtn">⬅ Back</button>
      <h2>${character.name}</h2>
      <img src="${character.photo}" alt="${character.name}" />
      <p><strong>BirthDate:</strong> ${character.born}</p>
      <h1>Episodes</h1>
      <ul>
        ${character.appearsInEpisodes
          .map((ep) => {
            const parts = ep.split("/");
            const epId = parts[parts.length - 1];
            return `<li data-epid="${epId}">Episode ${epId}</li>`;
          })
          .join("")}
      </ul>
    </div>
  `;

  // Go back to character list
  document.getElementById("backBtn").addEventListener("click", () => {
    history.pushState({ view: "list" }, "", "#");
    renderCharacterList(searchInput.value);
  });

  // Add episode click listeners
  document.querySelectorAll("li[data-epid]").forEach((li) => {
    li.addEventListener("click", () => {
      const id = li.dataset.epid;
      history.pushState({ view: "episode", id }, "", `#episode-${id}`);
      renderEpisodeDetail(id);
    });
  });
}

export async function renderEpisodeDetail(id) {
  app.innerHTML = "<p>Loading episode...</p>";

  const episode = await getEpisodeById(id);

  app.innerHTML = `
    <div class="episode-detail">
      <button id="backBtn">⬅ Back</button>
      <h2>${episode.title}</h2>
      <p><strong>Season:</strong> ${episode.season}</p>
      <p><strong>Episode:</strong> ${episode.episode}</p>
      <p><strong>Air date:</strong> ${episode.releaseDate}</p>
      <h3>Rate this episode</h3>
      <p><strong>Description:</strong>${episode.description}</p>
      <div id="star-rating" class="stars">
  <span > <i data-value="1" class="fa fa-star" aria-hidden="true"></i></span>
  <span > <i data-value="2" class="fa fa-star" aria-hidden="true"></i></span>
  <span > <i data-value="3" class="fa fa-star" aria-hidden="true"></i></span>
  <span > <i data-value="4" class="fa fa-star" aria-hidden="true"></i></span>
  <span > <i data-value="5" class="fa fa-star" aria-hidden="true"></i></span>
</div>
      <h4>Media</h4>
      <div id="average"></div>
      <p id="ratingMessage"></p>
    </div>
     
  `;

  function averageRating() {
    const ratings = episode.ratings;
    let cont = 0;
    let sum = 0;
    let media = 0;
    for (let rate of ratings) {
      cont++;
      sum = sum + rate;
    }
    media = sum / cont;
    return media;
  }

  // Return to previous view
  document.getElementById("backBtn").addEventListener("click", () => {
    history.back();
  });

  const starsContainer = document.getElementById("star-rating");

  // Send rating button
  starsContainer.addEventListener("click", async (e) => {
    if (e.target.tagName === "I") {
      const stars = parseInt(e.target.dataset.value);
      try {
        const updatedEpisode = await rateEpisode(episode.id, stars);
        console.log("Episode updated:", updatedEpisode);
      } catch (error) {
        console.error(error);
      }
    }
  });

  const average = document.getElementById("average");

  function showsAverage() {
    const resultAverage = averageRating(); // make sure this returns a number like 3.7
    console.log("result: " + resultAverage);

    let stars = "";
    //calculate the fullStars , do a floor to go up in the decimal
    const fullStars = Math.floor(resultAverage);
    //this a third condition , it thinks about the condition
    //resultAverage - fullStars >= 0.5 with true:false
    const halfStar = resultAverage - fullStars >= 0.5 ? 1 : 0;
    //the empty stars are the diference between the total stars , the full stars and the half stars
    const emptyStars = 5 - fullStars - halfStar;

    // Add full stars
    for (let i = 0; i < fullStars; i++) {
      stars += "<i class='fa fa-star' aria-hidden='true'></i>";
    }

    // Add half star if needed
    if (halfStar) {
      stars += "<i class='fa fa-star-half-o' aria-hidden='true'></i>";
    }

    // Add empty stars
    for (let i = 0; i < emptyStars; i++) {
      stars += "<i class='fa fa-star-o' aria-hidden='true'></i>";
    }

    average.innerHTML = stars; // set the stars in the element
    console.log(stars);
  }

  showsAverage();
}
