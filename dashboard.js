document.addEventListener("DOMContentLoaded", () => {
  // initialize map AFTER DOM is ready
  const map = L.map("map").setView([26.4511, 80.1910], 17);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
  }).addTo(map);

  let markers = [];

  async function loadLocations() {
    const res = await fetch("/locations");
    const data = await res.json();

    markers.forEach((m) => map.removeLayer(m));
    markers = [];

    const list = document.getElementById("locList");
    list.innerHTML = "";

    data.forEach((loc) => {
      const marker = L.marker([loc.latitude, loc.longitude])
        .addTo(map)
        .bindPopup(`<b>${loc.name}</b><br>${loc.description || ""}`);
      markers.push(marker);

      const item = document.createElement("div");
      item.className = "loc-item";
      item.innerHTML = `
        <span>${loc.name}</span>
        <div>
          <button class="edit" onclick="editLocation('${loc._id}', '${loc.name}', ${loc.latitude}, ${loc.longitude})">Edit</button>
          <button onclick="deleteLocation('${loc._id}')">Delete</button>
        </div>`;
      list.appendChild(item);
    });
  }

  document.getElementById("addBtn").addEventListener("click", async () => {
    const name = document.getElementById("name").value.trim();
    const latitude = parseFloat(document.getElementById("latitude").value);
    const longitude = parseFloat(document.getElementById("longitude").value);
    const description = document.getElementById("description").value.trim();

    if (!name || isNaN(latitude) || isNaN(longitude)) {
      return alert("⚠️ Please enter valid location details");
    }

    const res = await fetch("/locations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, latitude, longitude, description }),
    });

    const data = await res.json();
    alert(data.message);
    loadLocations();
  });

  window.editLocation = async (id, oldName, oldLat, oldLng) => {
    const name = prompt("Enter new name:", oldName);
    const latitude = parseFloat(prompt("Enter new latitude:", oldLat));
    const longitude = parseFloat(prompt("Enter new longitude:", oldLng));

    if (!name || isNaN(latitude) || isNaN(longitude)) return alert("Invalid input");

    const res = await fetch(`/locations/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, latitude, longitude }),
    });

    const data = await res.json();
    alert(data.message);
    loadLocations();
  };

  window.deleteLocation = async (id) => {
    if (!confirm("Are you sure you want to delete this location?")) return;
    const res = await fetch(`/locations/${id}`, { method: "DELETE" });
    const data = await res.json();
    alert(data.message);
    loadLocations();
  };

  document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.clear();
    window.location.href = "index.html";
  });

  // ✅ Click map to autofill lat/lng fields
  map.on("click", (e) => {
    document.getElementById("latitude").value = e.latlng.lat.toFixed(6);
    document.getElementById("longitude").value = e.latlng.lng.toFixed(6);
  });

  // Load existing locations
  loadLocations();
});
