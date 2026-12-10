function cardHTML(game) {
  const notesHTML = game.notes.map(function (note) {
    return `<li>${note}</li>`;
  }).join("");

  return `
    <li>
      <article class="card">
        <div class="card-faces">
          <div class="card-front">
            <img class="card-cover" src="${game.cover}" alt="" width="300" height="450">
            <div class="card-info">
              <h2>${game.title}</h2>
              <p class="card-tags">${game.tags}</p>
              <p class="card-hook">${game.hook}</p>
            </div>
          </div>
          <div class="card-back" inert>
            <h3>Designer notes</h3>
            <ul>${notesHTML}</ul>
            <p><strong>What I'd steal:</strong> ${game.steal}</p>
          </div>
        </div>
        <button class="flip-button" type="button" aria-pressed="false" aria-label="Designer notes: ${game.title}">Designer notes</button>
      </article>
    </li>`;
}

document.querySelector(".game-list").innerHTML = games.map(cardHTML).join("");

function setFlipped(card, flipped) {
  card.classList.toggle("is-flipped", flipped);

  card.querySelector(".flip-button").setAttribute("aria-pressed", flipped);

  card.querySelector(".card-front").inert = flipped;
  card.querySelector(".card-back").inert = !flipped;
}

const flipButtons = document.querySelectorAll(".flip-button");

flipButtons.forEach(function (button) {
  const card = button.closest(".card");

  button.addEventListener("click", function () {
    const isFlipped = card.classList.contains("is-flipped");
    setFlipped(card, !isFlipped);
  });
});

const flipAllButton = document.querySelector(".flip-all-button");

flipAllButton.addEventListener("click", function () {
  const flipAll = flipAllButton.getAttribute("aria-pressed") !== "true";
  flipAllButton.setAttribute("aria-pressed", flipAll);

  document.querySelectorAll(".card").forEach(function (card) {
    setFlipped(card, flipAll);
  });
});
