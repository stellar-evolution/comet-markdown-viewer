# Markdown Local Reader

A lightweight Chrome extension (Manifest V3) that automatically renders local Markdown files (`.md`) with a beautiful, book-like reading view in Comet Browser (or any Chromium-based browser).

## Features

- ✨ **Automatic rendering** – Opens `.md` files with a clean, readable layout
- 📖 **Book-like design** – Serif fonts, comfortable line spacing, and a paper-like background
- ⌨️ **Fullscreen mode** – Press `Control+`` to toggle fullscreen (hides tabs & UI)
- 🔒 **100% local** – No network requests, all processing happens in your browser
- ⚡ **Lightweight** – Minimal dependencies, uses the fast `marked.js` parser
- 🎯 **File URLs only** – Only activates on local `file://` URLs, never on web pages

## What It Does

When you open a `.md` or `.markdown` file in Comet Browser:

1. The extension detects it's a plain text Markdown file
2. Parses the Markdown into HTML using `marked.js`
3. Replaces the raw text with a beautifully formatted document
4. Applies a comfortable reading style: centered column, serif font, pleasant colors

**Before:** Ugly raw text in `<pre>` tags
**After:** A clean, readable document with proper formatting

## Installation

### Step 1: Load the Extension in Comet Browser

1. **Open Comet Browser** (or Chrome/Edge/any Chromium browser)

2. **Navigate to Extensions page:**
   - Type `chrome://extensions/` in the address bar and press Enter
   - Or go to: **Menu → More Tools → Extensions**

3. **Enable Developer Mode:**
   - Toggle the **"Developer mode"** switch in the top-right corner

4. **Load the extension:**
   - Click **"Load unpacked"**
   - Navigate to this folder (`comet-markdown-viewer`)
   - Click **"Select Folder"** (or "Open")

5. **You should see** "Markdown Local Reader" appear in your extensions list

### Step 2: Allow Access to File URLs

This is **required** for the extension to work on local files.

1. On the Extensions page (`chrome://extensions/`), find **"Markdown Local Reader"**

2. Click **"Details"**

3. Scroll down and **enable** the option:
   - ☑️ **"Allow access to file URLs"**

4. Done! The extension is now ready.

## Usage

### Set Markdown Files to Open in Comet Browser

On **macOS**:
1. Right-click any `.md` file in Finder
2. Select **"Get Info"** (or press `⌘ + I`)
3. Under **"Open with:"**, choose **Comet Browser** (or your Chromium browser)
4. Click **"Change All..."** to apply to all `.md` files

On **Windows**:
1. Right-click any `.md` file
2. Select **"Open with" → "Choose another app"**
3. Select your browser (Comet/Chrome/Edge)
4. Check **"Always use this app to open .md files"**
5. Click **OK**

On **Linux**:
- Use your file manager's "Open With" settings, or
- Set the default application using `xdg-mime`:
  ```bash
  xdg-mime default comet-browser.desktop text/markdown
  ```

### Open a Markdown File

1. **Double-click** any `.md` file (or drag it into Comet Browser)
2. The extension automatically renders it with the book-like layout
3. **Optional:** Press **Control+`** (backtick) to toggle fullscreen mode (hides tabs & UI)
   - Press **Control+`** again or **Escape** to exit fullscreen
4. Enjoy reading!

## File Structure

```
comet-markdown-viewer/
├── manifest.json          # Extension manifest (Manifest V3)
├── content.js             # Main logic: detects & renders markdown
├── reader.css             # Book-like styling
├── lib/
│   └── marked.min.js      # Markdown parser (v11.2.0)
├── icon.png               # Extension icon (128x128)
└── README.md              # This file
```

## How It Works

1. **Content script runs** on all `file://*` URLs (see `manifest.json`)
2. **Checks if**:
   - The URL ends in `.md` or `.markdown`
   - The page contains plain text (not already rendered HTML)
3. **If yes**:
   - Extracts the raw Markdown text from the page
   - Parses it using `marked.js` → HTML
   - Replaces the page content with a styled `<main class="md-reader">` container
   - Applies the `reader.css` stylesheet
4. **Result**: Beautiful, readable document instead of raw text

## Customization

### Change the Width (Super Easy!)

Open [reader.css](reader.css) and find the **customization section at the top** (lines 13-36).

Simply **uncomment** one of the preset widths:

```css
/* Default: Narrow (book-like, 720px) */
:root {
  --reader-width: 720px;
}

/* Medium: Comfortable (900px) */
/* :root {
  --reader-width: 900px;
} */
```

**To change width:**
1. Comment out the current `:root { ... }` block (add `/*` and `*/`)
2. Uncomment your preferred width preset
3. Or set a custom value: `:root { --reader-width: 850px; }`
4. Reload the extension: `chrome://extensions/` → refresh icon
5. Hard refresh your `.md` file: `Ctrl+Shift+R`

### Change Other Styling

Edit [reader.css](reader.css) to customize:

- **Colors:** Change `background-color` and `color` values
- **Font:** Modify `font-family` (default: Georgia serif)
- **Spacing:** Change `line-height`, `margin`, `padding` values

### Change Markdown Parser Options

Edit [content.js](content.js), find the `marked.setOptions()` call:

```javascript
marked.setOptions({
  breaks: true,        // Convert line breaks to <br>
  gfm: true,          // GitHub Flavored Markdown
  headerIds: true,    // Add IDs to headings
  smartLists: true,   // Smarter list behavior
  // ... add more options
});
```

See [marked.js documentation](https://marked.js.org/using_advanced) for all options.

## Supported Markdown Features

- **Headings** (`# H1` through `###### H6`)
- **Bold** (`**bold**`) and *italic* (`*italic*`)
- **Links** (`[text](url)`)
- **Images** (`![alt](url)`)
- **Lists** (ordered and unordered, nested)
- **Code blocks** (`` `inline` `` and fenced ` ``` `)
- **Blockquotes** (`> quote`)
- **Tables** (GFM-style)
- **Horizontal rules** (`---`)
- **Task lists** (`- [ ]` and `- [x]`)

## Troubleshooting

### Extension doesn't activate on `.md` files

- **Check**: Did you enable **"Allow access to file URLs"** in extension details?
- **Check**: Is the file actually ending in `.md` or `.markdown`?
- **Check**: Open DevTools Console (`F12`) and look for errors

### Styling looks wrong

- Make sure `reader.css` is in the same folder as `manifest.json`
- Try reloading the extension: `chrome://extensions/` → Click the refresh icon
- Hard refresh the `.md` file: `Ctrl+Shift+R` (or `⌘+Shift+R` on macOS)

### Markdown isn't rendering correctly

- Check that `lib/marked.min.js` exists and is valid
- Open DevTools Console and look for JavaScript errors
- Verify the markdown syntax is valid

## License

This extension is provided as-is for personal use. The `marked.js` library is MIT licensed.

## Credits

- **Markdown parser:** [marked.js](https://marked.js.org/) by Christopher Jeffrey and contributors
- **Extension built for:** Comet Browser (Chromium-based)

---

**Enjoy your beautifully rendered Markdown files!** 📖✨
