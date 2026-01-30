chrome.webNavigation.onBeforeNavigate.addListener((details) => {
  chrome.storage.sync.get(
    ["blockedSites", "isBlockingEnabled"],
    (data) => {
      if (!data.isBlockingEnabled) return;

      const blockedSites = data.blockedSites || [];
      for (let site of blockedSites) {
        if (details.url.includes(site)) {
          chrome.tabs.update(details.tabId, {
            url: chrome.runtime.getURL("block.html")
          });
          break;
        }
      }
    }
  );
});
