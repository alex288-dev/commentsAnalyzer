// Helper to get video ID from content script
function getVideoIdFromTab() {
  return new Promise((resolve) => {
    chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
      chrome.tabs.sendMessage(tabs[0].id, {action: 'getVideoId'}, (response) => {
        resolve(response && response.videoId);
      });
    });
  });
}

// Fetch comments from YouTube Data API
async function fetchComments(videoId) {
  const API_KEY = ''; // YouTube API key
  let comments = [];
  let nextPageToken = '';
  while (comments.length < 700) {
    const url = `https://www.googleapis.com/youtube/v3/commentThreads?part=snippet&videoId=${videoId}&maxResults=100&order=relevance&pageToken=${nextPageToken}&key=${API_KEY}`;
    const res = await fetch(url);
    const data = await res.json();
    if (!data.items) break;
    comments = comments.concat(data.items);
    if (!data.nextPageToken) break;
    nextPageToken = data.nextPageToken;
  }
  return comments.slice(0, 700);
}

// Analyze comments with Gemini API and return summary
async function analyzeCommentsWithGemini(comments) {
  const GEMINI_API_KEY = '';
  const endpoint = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite-preview-06-17:generateContent?key=' + GEMINI_API_KEY;
  // Prepare the prompt
  const commentTexts = comments.map(item => item.snippet.topLevelComment.snippet.textDisplay).join('\n');
  const prompt = `Analyze the following YouTube comments and write a concise summary of the overall public opinion, highlighting main themes, sentiments, and any notable points.\n\nComments:\n${commentTexts}`;
  const body = {
    contents: [{ parts: [{ text: prompt }] }]
  };
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body)
  });
  const data = await res.json();
  if (data && data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts && data.candidates[0].content.parts[0].text) {
    return data.candidates[0].content.parts[0].text;
  } else {
    return 'Failed to generate summary.';
  }
}

function renderSummary(summary) {
  const container = document.getElementById('comments-container');
  container.innerHTML = `<h3>Summary of Public Opinion</h3><div class="summary">${summary}</div>`;
}

(async function() {
  const videoId = await getVideoIdFromTab();
  if (!videoId) {
    document.getElementById('comments-container').textContent = 'Not a YouTube video page.';
    return;
  }
  try {
    document.getElementById('comments-container').textContent = 'Loading comments...';
    const comments = await fetchComments(videoId);
    document.getElementById('comments-container').textContent = 'Analyzing comments...';
    const summary = await analyzeCommentsWithGemini(comments);
    renderSummary(summary);
  } catch (e) {
    document.getElementById('comments-container').textContent = 'Failed to fetch or analyze comments.';
  }
})(); 