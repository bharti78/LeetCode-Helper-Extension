
chrome.runtime.onInstalled.addListener(() => {
  chrome.alarms.create("dailyReminder", { delayInMinutes: 1, periodInMinutes: 1440 });
});

chrome.alarms.onAlarm.addListener(alarm => {
  if (alarm.name === "dailyReminder") {
    chrome.notifications.create({
      type: "basic",
      iconUrl: "icon.png",
      title: "LeetCode Reminder",
      message: "Solve at least one problem today to keep your streak!"
    });
  }
});
