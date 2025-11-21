// Module that handles API requests to the Rick and Morty API
const API_BASE = "https://stranger-things-api.fly.dev/api/v1";
const API_LOCAL = "http://localhost:3000/episodes";

export async function getCharacters(name = "") {
  const response = await fetch(`${API_BASE}/characters/?name=${name}`);
  if (!response.ok) throw new Error("Failed to fetch characters");
  const data = await response.json();
  console.log(data);
  return data;
}
export async function getCharacterById(id) {
  const response = await fetch(`${API_BASE}/characters/${id}`);
  if (!response.ok) throw new Error("Character not found");
  const data = await response.json();
  console.log(data);
  return data;
}

export async function getEpisodeById(id) {
  const response = await fetch(`http://localhost:3000/episodes/${id}`);
  if (!response.ok) throw new Error("Episode not found");
  return response.json();
}

export async function rateEpisode(episodeId, stars) {
  try {
    if (stars < 1 || stars > 5) {
      throw new Error("Rating must be between 1 and 5 stars");
    }
    //It try to enter in our local api
    //If it doesnt exists it shows an error
    const getRes = await fetch(`${API_LOCAL}/${episodeId}`);
    if (!getRes.ok)
      throw new Error(`Error fetching episode: ${getRes.statusText}`);
    //It convert the response to a json
    const episode = await getRes.json();

    //If the atributte ratings doesnt exist , it creates the atributtes ratings

    if (!episode.ratings) episode.ratings = [];
    //It adds the ratings
    episode.ratings.push(stars);
    //It updates the attribute by the method put ande the episode id
    const putRes = await fetch(`${API_LOCAL}/${episodeId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(episode),
    });
    if (!putRes.ok)
      throw new Error(`Error updating episode: ${putRes.statusText}`);

    return await putRes.json();
  } catch (error) {
    console.error(error);
    throw error;
  }
}
