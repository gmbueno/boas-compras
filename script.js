const search = document.querySelector("#search");
const filters = [...document.querySelectorAll("[data-filter]")];
const cards = [...document.querySelectorAll(".card")];
const count = document.querySelector("#result-count");
const empty = document.querySelector("#empty");
const reset = document.querySelector("#reset");

const normalize = (text) => text
  .normalize("NFD")
  .replace(/\p{Diacritic}/gu, "")
  .toLocaleLowerCase("pt-BR");

const searchableCards = cards.map((card) => ({
  card,
  category: card.dataset.category,
  text: normalize(card.textContent),
}));

let category = "todas";

function updateResults() {
  const terms = normalize(search.value).trim().split(/\s+/).filter(Boolean);
  let visible = 0;

  for (const entry of searchableCards) {
    const matchesCategory = category === "todas" || entry.category === category;
    const matchesSearch = terms.every((term) => entry.text.includes(term));
    entry.card.hidden = !matchesCategory || !matchesSearch;
    if (!entry.card.hidden) visible += 1;
  }

  count.textContent = visible === 1 ? "1 compra" : `${visible} compras`;
  empty.hidden = visible !== 0;
}

function selectCategory(value) {
  category = value;
  for (const filter of filters) {
    filter.setAttribute("aria-pressed", String(filter.dataset.filter === category));
  }
}

function resetResults() {
  search.value = "";
  selectCategory("todas");
  updateResults();
}

function revealLinkedCard(hash) {
  const card = cards.find((item) => `#${item.id}` === hash);
  if (card?.hidden) {
    resetResults();
    card.scrollIntoView({ block: "start" });
  }
}

search.addEventListener("input", updateResults);
for (const filter of filters) {
  filter.addEventListener("click", () => {
    selectCategory(filter.dataset.filter);
    updateResults();
  });
}
reset.addEventListener("click", () => {
  resetResults();
  search.focus();
});
window.addEventListener("hashchange", () => revealLinkedCard(location.hash));
const featureLink = document.querySelector(".hero-feature a");
featureLink.addEventListener("click", () => revealLinkedCard(featureLink.hash));

updateResults();
revealLinkedCard(location.hash);
document.querySelector("#search-controls").hidden = false;
document.querySelector("#filter-controls").hidden = false;
