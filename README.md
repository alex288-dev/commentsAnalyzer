# Comments Analyzer

## Description

This project is a Chrome extension that analyzes comments under YouTube videos. It provides features like sentiment analysis and comment summarization to help users quickly grasp the essence of discussions.

## Features

*   **Sentiment Analysis:** Determine the emotional tone of comments (positive, negative, neutral).
*   **Comment Summarization:** Generate concise summaries of lengthy comment threads.
*   **User-friendly Popup:** A simple and intuitive popup interface for interacting with the extension.

## Installation

To install the Comments Analyzer Chrome extension, follow these steps:

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/commentsAnalyzer.git
    ```
2.  **Open Chrome and navigate to `chrome://extensions/`**.
3.  **Enable "Developer mode"** by toggling the switch in the top right corner.
4.  **Click on "Load unpacked"** and select the cloned `commentsAnalyzer` directory.
5.  The extension should now be installed and visible in your Chrome toolbar.

## Usage

1.  **Navigate to a YouTube video page.**
2.  **Click on the "Comments Analyzer" extension icon** in your Chrome toolbar.
3.  The popup will display options and analyses related to the comments on the current YouTube video page.
4.  **Interact with the provided features** (sentiment analysis, summarization) as desired.

## Project Structure

*   `manifest.json`: Defines the extension's properties, permissions, and background scripts.
*   `popup.html`: The HTML structure for the extension's popup interface.
*   `popup.js`: The JavaScript logic for the popup interface.
*   `content.js`: The content script that interacts with the webpage's DOM to extract comments.
*   `styles.css`: The CSS for styling the popup interface.
