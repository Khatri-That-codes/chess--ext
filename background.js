console.log("Service worker loaded");

chrome.runtime.onMessage.addListener((msg, sender) => {
  console.log("Message received:", msg);
});
