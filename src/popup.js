document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("enabled-toggle");

  chrome.storage.sync.get(["enabled"], (result) => {
    toggle.checked = result.enabled !== false;
  });

  toggle.addEventListener("change", () => {
    chrome.storage.sync.set({
      enabled: toggle.checked
    });
  });
});