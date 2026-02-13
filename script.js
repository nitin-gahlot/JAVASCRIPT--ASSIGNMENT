const form = document.getElementById("eventForm");
const container = document.getElementById("eventContainer");
const clearAllBtn = document.getElementById("clearAll");
const addSampleBtn = document.getElementById("addSample");

form.addEventListener("submit", function(e) {
    e.preventDefault();
    addEvent(title.value, date.value, category.value, description.value);
    form.reset();
});

function getCategoryColor(category) {
    switch(category) {
        case "Conference": return "#4e73df";
        case "Workshop": return "#1cc88a";
        case "Social": return "#e83e8c";
        case "Meeting": return "#f6c23e";
        default: return "#667eea";
    }
}

function addEvent(title, date, category, description) {

    const empty = document.querySelector(".empty-state");
    if (empty) empty.remove();

    const card = document.createElement("div");
    card.classList.add("event-card");

    card.innerHTML = `
        <button class="delete-btn">×</button>
        <h3>${title}</h3>
        <small>📅 ${date}</small><br>
        <span class="category-tag"
              style="background:${getCategoryColor(category)}">
              ${category}
        </span>
        <p>${description}</p>
    `;

    container.appendChild(card);
}

// Event Delegation
container.addEventListener("click", function(e) {
    if (e.target.classList.contains("delete-btn")) {
        e.target.parentElement.remove();

        if (container.children.length === 0) {
            container.innerHTML =
            `<div class="empty-state">📅 No events yet. Add your first event!</div>`;
        }
    }
});

// Clear All
clearAllBtn.addEventListener("click", function() {
    container.innerHTML =
    `<div class="empty-state">📅 No events yet. Add your first event!</div>`;
});

// Sample Event
addSampleBtn.addEventListener("click", function() {
    addEvent("Grafest", "2026-01-14", "Social", "Fun social gathering event");
});

// Only Key Detection (Simplified DOM Demo)
document.addEventListener("keydown", function(e) {
    document.getElementById("keyPressed").innerText = e.key;
});