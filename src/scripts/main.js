import { renderCharacterList, renderCharacterDetail } from "./app.js";
import "../scss/style.scss";

// DOM references
const searchInput = document.getElementById("searchInput");

// Initial render
renderCharacterList();

// Search input event
searchInput.addEventListener("input", (e) => {
  const value = e.target.value.trim();
  renderCharacterList(value);
});

// Handle SPA navigation (when back/forward buttons are pressed)
window.addEventListener("popstate", (e) => {
  if (e.state?.view === "character") renderCharacterDetail(e.state.id);
  else if (e.state?.view === "episode") renderEpisodeDetail(e.state.id);
  else renderCharacterList(searchInput.value);
});
