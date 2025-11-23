/**
 * Markdown Local Reader - Content Script
 *
 * This script detects when a local .md file is opened in the browser
 * and automatically renders it with a beautiful, book-like layout.
 */

(function() {
  'use strict';

  // Ensure we only run once per page
  if (window.hasOwnProperty('markdownReaderInitialized')) {
    return;
  }
  window.markdownReaderInitialized = true;

  /**
   * Check if this page should be processed
   * Only process:
   * - file:// protocol pages
   * - Pages with .md or .markdown extension
   * - Pages that appear to be plain text (not already rendered HTML)
   */
  function shouldProcessPage() {
    // Must be a file:// URL
    if (window.location.protocol !== 'file:') {
      return false;
    }

    // Check if the file has a .md or .markdown extension
    const pathname = window.location.pathname.toLowerCase();
    if (!pathname.endsWith('.md') && !pathname.endsWith('.markdown')) {
      return false;
    }

    // Check if the page is just plain text
    // Chrome typically renders local text files inside a <pre> tag
    // or as plain text in the body with minimal DOM structure
    const body = document.body;

    // If there's already complex HTML structure, don't process
    if (body.querySelector('article, main.md-reader, div.container, section')) {
      return false;
    }

    // If there's a <pre> tag (typical for text files) or just text nodes, process it
    const hasPre = body.querySelector('pre');
    const hasMinimalStructure = body.children.length <= 2; // Minimal DOM

    return hasPre || hasMinimalStructure;
  }

  /**
   * Extract the raw markdown text from the page
   */
  function extractMarkdownText() {
    // Chrome typically wraps text files in a <pre> tag
    const preElement = document.querySelector('pre');
    if (preElement) {
      return preElement.textContent;
    }

    // Fallback: get all text from body
    return document.body.textContent || document.body.innerText;
  }

  /**
   * Render the markdown and replace page content
   */
  function renderMarkdown(markdownText) {
    // Parse markdown to HTML using marked.js
    // marked is loaded before this script (see manifest.json)
    if (typeof marked === 'undefined') {
      console.error('Markdown Local Reader: marked.js library not loaded');
      return;
    }

    // Configure marked for security and options
    marked.setOptions({
      breaks: true,        // Convert line breaks to <br>
      gfm: true,          // GitHub Flavored Markdown
      headerIds: true,    // Add IDs to headings
      mangle: false,      // Don't escape autolinked emails
      pedantic: false,    // Use original markdown.pl behavior
      smartLists: true,   // Use smarter list behavior
      smartypants: false  // Don't use smart quotes/dashes
    });

    let htmlContent;
    try {
      htmlContent = marked.parse(markdownText);
    } catch (error) {
      console.error('Markdown Local Reader: Error parsing markdown', error);
      return;
    }

    // Get the filename for the title
    const filename = window.location.pathname.split('/').pop();

    // Replace the entire page with our reader layout
    document.documentElement.innerHTML = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${filename}</title>
</head>
<body>
  <main class="md-reader">
    ${htmlContent}
  </main>
</body>
</html>
    `.trim();

    // Re-inject the CSS (since we replaced the entire DOM)
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = chrome.runtime.getURL('reader.css');
    document.head.appendChild(link);

    // Add fullscreen toggle via Escape key
    addEscapeFullscreenToggle();
  }

  /**
   * Add keyboard fullscreen toggle functionality
   * Press Control+` (backtick) to toggle fullscreen (Escape also exits)
   */
  function addEscapeFullscreenToggle() {
    document.addEventListener('keydown', (e) => {
      // Check for Control+` (backtick)
      if (e.key === '`' && e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey) {
        // Prevent default browser behavior
        e.preventDefault();

        // Toggle fullscreen
        if (!document.fullscreenElement) {
          // Enter fullscreen
          document.documentElement.requestFullscreen().catch(err => {
            console.error('Fullscreen request failed:', err);
          });
        } else {
          // Exit fullscreen
          document.exitFullscreen();
        }
      }
    });
  }

  /**
   * Main execution
   */
  function init() {
    if (!shouldProcessPage()) {
      return;
    }

    const markdownText = extractMarkdownText();

    if (!markdownText || markdownText.trim().length === 0) {
      return;
    }

    renderMarkdown(markdownText);
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
