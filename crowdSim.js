// public/crowdSim.js
function simulateCrowdData() {
  const crowdList = document.getElementById("crowdList");
  if (!window.locationsMap || Object.keys(window.locationsMap).length === 0) {
    crowdList.innerHTML = "<li>Loading...</li>";
    return;
  }
  crowdList.innerHTML = "";
  Object.keys(window.locationsMap).forEach(name => {
    const li = document.createElement("li");
    const level = Math.floor(Math.random() * 3); // 0,1,2
    const labels = ["Low","Medium","High"];
    li.textContent = `${name} — ${labels[level]}`;
    li.className = ["low","medium","high"][level];
    crowdList.appendChild(li);
  });
}
setInterval(simulateCrowdData, 5000);
window.addEventListener("load", simulateCrowdData);
