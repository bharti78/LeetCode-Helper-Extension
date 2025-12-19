
const notesBox = document.getElementById("notes");
const saveBtn = document.getElementById("save");
const streakText = document.getElementById("streak");

async function getActiveTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab;
}

function updateStreak() {
  chrome.storage.local.get(["lastDate", "streak"], res => {
    const today = new Date().toDateString();
    let streak = res.streak || 0;

    if (res.lastDate !== today) {
      streak += 1;
      chrome.storage.local.set({ lastDate: today, streak });
    }
    streakText.textContent = `Streak: ${streak} days`;
  });
}

saveBtn.onclick = async () => {
  const tab = await getActiveTab();
  const key = tab.url;
  chrome.storage.local.set({ [key]: notesBox.value });
};

(async () => {
  const tab = await getActiveTab();
  chrome.storage.local.get([tab.url, "streak"], res => {
    notesBox.value = res[tab.url] || "";
    streakText.textContent = `Streak: ${res.streak || 0} days`;
  });
  updateStreak();
})();
