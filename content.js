chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getVideoId') {
    const urlParams = new URLSearchParams(window.location.search);
    const videoId = urlParams.get('v');
    sendResponse({ videoId });
  }
}); 