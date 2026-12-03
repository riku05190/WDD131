const gridContainer = document.getElementById("destination-grid");
const filterForm = document.getElementById("filter-form");
const searchInput = document.getElementById("search-input");
const regionSelect = document.getElementById("region-select");
const categorySelect = document.getElementById("category-select");
const sortSelect = document.getElementById("sort-select");
const resultCountEl = document.getElementById("result-count");
const tripToastEl = document.getElementById("trip-toast");
const detailDialog = document.getElementById("detail-dialog");
const dialogBody = document.getElementById("dialog-body");
const surpriseBtn = document.getElementById("surprise-btn");

function tagTemplate(tags) {
  return tags.map((tag) => `<li>${tag}</li>`).join("");
}

function ratingTemplate(rating) {
  let html = `<span
    class="rating"
    role="img"
    aria-label="Rating: ${rating} out of 5 stars"
  >`;
  for (let i = 1; i <= 5; i++) {
    if (i <= rating) {
      html += `<span aria-hidden="true">★</span>`;
    } else {
      html += `<span aria-hidden="true">☆</span>`;
    }
  }
  html += `</span>`;
  return html;
}

function destinationCardTemplate(dest, index) {
  const lazyAttr = index < 3 ? "" : 'loading="lazy"';
  return `<article class="dest-card">
    <div class="card-media">
      <img
        src="${dest.image}"
        alt="${dest.imageAlt}"
        width="600"
        height="375"
        ${lazyAttr}
      >
      <span class="region-badge">${dest.region} • ${dest.category}</span>
    </div>
    <div class="card-body">
      <h2>${dest.name}</h2>
      <div class="card-meta">
        <span class="card-cost">Est: ${formatYen(dest.estimatedCost)}</span>
        ${ratingTemplate(dest.rating)}
      </div>
      <ul class="card-tags" aria-label="Destination tags">
        ${tagTemplate(dest.tags)}
      </ul>
      <p class="card-desc">${dest.description}</p>
      <div class="card-actions">
        <button
          type="button"
          class="btn-secondary"
          data-action="details"
          data-id="${dest.id}"
        >
          View Details
        </button>
        <button
          type="button"
          class="btn-primary"
          data-action="add"
          data-id="${dest.id}"
        >
          + Add to Trip
        </button>
      </div>
    </div>
  </article>`;
}

function renderDestinations(list) {
  gridContainer.innerHTML = "";

  if (list.length === 0) {
    resultCountEl.textContent = "Showing 0 destinations";
    gridContainer.innerHTML = `
      <div class="empty-state">
        <h2>No matching destinations found</h2>
        <p>
          Try clearing your keyword search or selecting "All Regions" and
          "All Categories" to explore every spot in Japan.
        </p>
      </div>
    `;
    return;
  }

  const label = list.length === 1 ? "destination" : "destinations";
  resultCountEl.textContent = `Showing ${list.length} ${label}`;

  list.forEach((item, index) => {
    gridContainer.innerHTML += destinationCardTemplate(item, index);
  });
}

function filterAndSort(event) {
  if (event) {
    event.preventDefault();
  }

  const query = searchInput.value.trim().toLowerCase();
  const region = regionSelect.value;
  const category = categorySelect.value;
  const sortBy = sortSelect.value;

  const filtered = destinations.filter((dest) => {
    const matchesQuery =
      query === "" ||
      dest.name.toLowerCase().includes(query) ||
      dest.description.toLowerCase().includes(query) ||
      Boolean(dest.tags.find((tag) => tag.toLowerCase().includes(query)));

    const matchesRegion = region === "all" || dest.region === region;
    const matchesCategory = category === "all" || dest.category === category;

    return matchesQuery && matchesRegion && matchesCategory;
  });

  filtered.sort((a, b) => {
    if (sortBy === "cost-asc") {
      return a.estimatedCost - b.estimatedCost;
    } else if (sortBy === "rating-desc") {
      return b.rating - a.rating || a.name.localeCompare(b.name);
    }
    return a.name.localeCompare(b.name);
  });

  renderDestinations(filtered);
}

function addDestinationToItinerary(destId) {
  const dest = destinations.find((item) => item.id === destId);
  if (!dest) {
    return;
  }

  const itinerary = getSavedItinerary();
  const nextDay = itinerary.length + 1 <= 14 ? itinerary.length + 1 : 14;
  itinerary.push({
    stopId: "stop-" + Date.now(),
    destId: dest.id,
    name: dest.name,
    day: nextDay,
    category: dest.category,
    cost: dest.estimatedCost,
    image: dest.image
  });

  saveItinerary(itinerary);
  tripToastEl.textContent =
    `Added "${dest.name}" to your Budget Planner (${itinerary.length} stops).`;
}

function openDetailModal(destId) {
  const dest = destinations.find((item) => item.id === destId);
  if (!dest) {
    return;
  }

  dialogBody.innerHTML = `
    <div class="dialog-header">
      <h2 id="dialog-title">${dest.name}</h2>
      <button
        type="button"
        class="dialog-close"
        data-action="close-modal"
        aria-label="Close destination details"
      >
        ✕
      </button>
    </div>
    <img
      src="${dest.image}"
      alt="${dest.imageAlt}"
      class="dialog-image"
      width="600"
      height="375"
    >
    <div class="card-meta">
      <span class="card-cost">
        ${dest.region} • ${dest.category} • Est: ${formatYen(dest.estimatedCost)}
      </span>
      ${ratingTemplate(dest.rating)}
    </div>
    <p>${dest.description}</p>
    <div class="travel-tip">
      <strong>Local Travel Tip:</strong> ${dest.travelTip}
    </div>
    <div class="dialog-actions">
      <button
        type="button"
        class="btn-primary"
        data-action="modal-add"
        data-id="${dest.id}"
      >
        + Add to My Itinerary
      </button>
      <button
        type="button"
        class="btn-outline"
        data-action="close-modal"
      >
        Close
      </button>
    </div>
  `;

  detailDialog.showModal();
}

function handleCardActions(event) {
  const button = event.target.closest("button[data-action]");
  if (!button) {
    return;
  }

  const action = button.dataset.action;
  const destId = button.dataset.id;

  if (action === "details") {
    openDetailModal(destId);
  } else if (action === "add") {
    addDestinationToItinerary(destId);
  }
}

function handleModalActions(event) {
  if (event.target === detailDialog) {
    detailDialog.close();
    return;
  }

  const button = event.target.closest("button[data-action]");
  if (!button) {
    return;
  }

  if (button.dataset.action === "close-modal") {
    detailDialog.close();
  } else if (button.dataset.action === "modal-add") {
    addDestinationToItinerary(button.dataset.id);
    detailDialog.close();
  }
}

function openRandomDestination() {
  const randomIndex = Math.floor(Math.random() * destinations.length);
  openDetailModal(destinations[randomIndex].id);
}

function initHome() {
  initNavMenu();
  filterForm.addEventListener("submit", filterAndSort);
  searchInput.addEventListener("input", filterAndSort);
  regionSelect.addEventListener("change", filterAndSort);
  categorySelect.addEventListener("change", filterAndSort);
  sortSelect.addEventListener("change", filterAndSort);
  gridContainer.addEventListener("click", handleCardActions);
  detailDialog.addEventListener("click", handleModalActions);
  surpriseBtn.addEventListener("click", openRandomDestination);

  filterAndSort();
}

initHome();
