const plannerForm = document.getElementById("planner-form");
const destSelect = document.getElementById("dest-select");
const dayInput = document.getElementById("day-input");
const budgetInput = document.getElementById("budget-input");
const formErrorEl = document.getElementById("form-error");
const itineraryListEl = document.getElementById("itinerary-list");
const stopCountEl = document.getElementById("stop-count");
const totalCostEl = document.getElementById("total-cost");
const budgetDisplayEl = document.getElementById("budget-display");
const budgetStatusEl = document.getElementById("budget-status");
const progressBarEl = document.getElementById("budget-progress-bar");
const progressFillEl = document.getElementById("budget-progress-fill");
const clearBtn = document.getElementById("clear-btn");

let itinerary = getSavedItinerary();

function populateDestinationOptions() {
  const optionsHtml = destinations
    .map(
      (dest) =>
        `<option value="${dest.id}">` +
        `${dest.name} (${formatYen(dest.estimatedCost)})` +
        `</option>`
    )
    .join("");

  destSelect.innerHTML =
    `<option value="">-- Select a destination --</option>` + optionsHtml;
}

function calculateBudgetSummary() {
  const totalCost = itinerary.reduce((sum, stop) => sum + stop.cost, 0);
  const rawBudget = Number(budgetInput.value);
  const budgetLimit = rawBudget > 0 ? rawBudget : 20000;

  stopCountEl.textContent = String(itinerary.length);
  totalCostEl.textContent = formatYen(totalCost);
  budgetDisplayEl.textContent = formatYen(budgetLimit);

  const percent = Math.min(Math.round((totalCost / budgetLimit) * 100), 100);
  progressFillEl.style.width = `${percent}%`;
  progressBarEl.setAttribute("aria-valuenow", String(percent));

  if (totalCost > budgetLimit) {
    const overAmount = formatYen(totalCost - budgetLimit);
    budgetStatusEl.textContent = `Over Budget by ${overAmount}`;
    budgetStatusEl.classList.add("status-over");
    budgetStatusEl.classList.remove("status-ok");
    progressFillEl.classList.add("over");
  } else {
    const remaining = formatYen(budgetLimit - totalCost);
    budgetStatusEl.textContent = `Within Budget (${remaining} remaining)`;
    budgetStatusEl.classList.add("status-ok");
    budgetStatusEl.classList.remove("status-over");
    progressFillEl.classList.remove("over");
  }
}

function stopTemplate(stop) {
  return `<article class="stop-card">
    <div class="stop-info">
      <img
        src="${stop.image}"
        alt="${stop.name}"
        class="stop-thumb"
        width="72"
        height="54"
      >
      <div>
        <span class="stop-day">Day ${stop.day}</span>
        <h3>${stop.name}</h3>
        <p class="stop-meta">
          Category: ${stop.category} | Cost: ${formatYen(stop.cost)}
        </p>
      </div>
    </div>
    <button
      type="button"
      class="btn-danger"
      data-remove-id="${stop.stopId}"
      aria-label="Remove ${stop.name} from itinerary"
    >
      Remove
    </button>
  </article>`;
}

function renderItinerary() {
  itineraryListEl.innerHTML = "";

  if (itinerary.length === 0) {
    itineraryListEl.innerHTML = `
      <div class="empty-state">
        <h3>Your itinerary is currently empty</h3>
        <p>
          Select a destination on the left and click "+ Add Stop to Itinerary"
          to start building your Japan schedule.
        </p>
      </div>
    `;
    calculateBudgetSummary();
    return;
  }

  const sortedStops = [...itinerary].sort(
    (a, b) => a.day - b.day || a.name.localeCompare(b.name)
  );

  sortedStops.forEach((stop) => {
    itineraryListEl.innerHTML += stopTemplate(stop);
  });

  calculateBudgetSummary();
}

function handleAddStop(event) {
  event.preventDefault();
  formErrorEl.textContent = "";

  const selectedId = destSelect.value;
  const dayNum = Number(dayInput.value);
  const budgetVal = Number(budgetInput.value);

  const selectedDest = destinations.find((dest) => dest.id === selectedId);

  if (!selectedDest) {
    formErrorEl.textContent = "Please choose a destination to add.";
    return;
  }

  if (!Number.isInteger(dayNum) || dayNum < 1 || dayNum > 14) {
    formErrorEl.textContent = "Please enter a valid trip day between 1 and 14.";
    return;
  }

  if (Number.isNaN(budgetVal) || budgetVal < 1000) {
    formErrorEl.textContent = "Please enter a budget limit of at least ¥1,000.";
    return;
  }

  itinerary.push({
    stopId: "stop-" + Date.now(),
    destId: selectedDest.id,
    name: selectedDest.name,
    day: dayNum,
    category: selectedDest.category,
    cost: selectedDest.estimatedCost,
    image: selectedDest.image
  });

  saveItinerary(itinerary);
  renderItinerary();
  destSelect.value = "";
}

function handleRemoveStop(event) {
  const button = event.target.closest("button[data-remove-id]");
  if (!button) {
    return;
  }

  const removeId = button.dataset.removeId;
  itinerary = itinerary.filter((stop) => stop.stopId !== removeId);
  saveItinerary(itinerary);
  renderItinerary();
}

function handleResetSample() {
  itinerary = DEFAULT_ITINERARY.map((item) => ({ ...item }));
  saveItinerary(itinerary);
  plannerForm.reset();
  formErrorEl.textContent = "";
  renderItinerary();
}

function initPlanner() {
  initNavMenu();
  populateDestinationOptions();
  plannerForm.addEventListener("submit", handleAddStop);
  budgetInput.addEventListener("input", calculateBudgetSummary);
  itineraryListEl.addEventListener("click", handleRemoveStop);
  clearBtn.addEventListener("click", handleResetSample);

  renderItinerary();
}

initPlanner();
