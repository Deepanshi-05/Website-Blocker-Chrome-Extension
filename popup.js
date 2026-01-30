const sitesInput = document.getElementById("sites");
const toggle = document.getElementById("toggle");
const saveBtn = document.getElementById("save");
const status = document.getElementById("status");
const historyList = document.getElementById("history");

// Load saved data
chrome.storage.sync.get(["blockedSites", "isBlockingEnabled"], (data) => {
  const sites = data.blockedSites || [];
  sitesInput.value = sites.join("\n");
  toggle.checked = data.isBlockingEnabled ?? true;
  renderHistory(sites);
});

// Save data
saveBtn.addEventListener("click", () => {
  const sites = sitesInput.value
    .split("\n")
    .map(site => site.trim())
    .filter(site => site);

  chrome.storage.sync.set({
    blockedSites: sites,
    isBlockingEnabled: toggle.checked
  }, () => {
    status.textContent = "Saved Successfully";
    renderHistory(sites);

    setTimeout(() => {
      status.textContent = "";
    }, 2000);
  });
});

// Show history
function renderHistory(sites) {
  historyList.innerHTML = "";

  sites.forEach(site => {
    const li = document.createElement("li");
    li.textContent = site;
    historyList.appendChild(li);
  });
}
