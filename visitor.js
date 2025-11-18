// Initialize map
const map = L.map("map").setView([26.4511, 80.1910], 17);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap contributors",
}).addTo(map);

let allLocations = [];
let markers = [];
let routeControl = null;

// ✅ Fetch locations from backend (MongoDB)
async function loadLocations() {
  try {
    const res = await fetch("/locations");
    const data = await res.json();

    allLocations = Array.isArray(data) ? data : [];
    populateDropdowns();
    addMarkers();
  } catch (error) {
    console.error("❌ Failed to load locations:", error);
    alert("⚠️ Error loading locations from server.");
  }
}

// ✅ Populate “From” and “To” dropdowns
function populateDropdowns() {
  const fromSelect = document.getElementById("from");
  const toSelect = document.getElementById("to");

  fromSelect.innerHTML = "<option value=''>Select Start</option>";
  toSelect.innerHTML = "<option value=''>Select Destination</option>";

  allLocations.forEach((loc) => {
    const fromOption = document.createElement("option");
    fromOption.value = `${loc.latitude},${loc.longitude}`;
    fromOption.textContent = loc.name;

    const toOption = document.createElement("option");
    toOption.value = `${loc.latitude},${loc.longitude}`;
    toOption.textContent = loc.name;

    fromSelect.appendChild(fromOption);
    toSelect.appendChild(toOption);
  });
}

// ✅ Add all markers to map
function addMarkers() {
  markers.forEach((m) => map.removeLayer(m));
  markers = [];

  allLocations.forEach((loc) => {
    const marker = L.marker([loc.latitude, loc.longitude])
      .addTo(map)
      .bindPopup(`<b>${loc.name}</b><br>${loc.description || "No details available"}`);
    markers.push(marker);
  });
}

// ✅ Draw shortest route between two points
document.getElementById("routeBtn").addEventListener("click", () => {
  const fromVal = document.getElementById("from").value;
  const toVal = document.getElementById("to").value;

  if (!fromVal || !toVal) {
    alert("⚠️ Please select both starting and destination locations!");
    return;
  }

  const [fromLat, fromLng] = fromVal.split(",").map(Number);
  const [toLat, toLng] = toVal.split(",").map(Number);

  // Remove previous route if exists
  if (routeControl) map.removeControl(routeControl);

  // Add new route
  routeControl = L.Routing.control({
    waypoints: [
      L.latLng(fromLat, fromLng),
      L.latLng(toLat, toLng),
    ],
    lineOptions: {
      styles: [{ color: "#558B2F", weight: 5, opacity: 0.9 }],
    },
    addWaypoints: false,
    draggableWaypoints: false,
    fitSelectedRoutes: true,
    show: false,
  }).addTo(map);
});

// ✅ Auto-load locations when page opens
loadLocations();
