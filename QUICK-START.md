# Quick Start Guide

## Installation (3 steps)

### 1. Load Extension in Comet Browser

1. Open Comet and go to: `chrome://extensions/`
2. Enable **"Developer mode"** (toggle in top-right)
3. Click **"Load unpacked"**
4. Select this folder: `comet-markdown-viewer`

### 2. Enable File Access

1. On the extensions page, find **"Markdown Local Reader"**
2. Click **"Details"**
3. Enable: ☑️ **"Allow access to file URLs"**

### 3. Test It

1. Open the included `test-example.md` file in Comet Browser
   - You can drag-and-drop it into the browser window
   - Or right-click → "Open With" → Comet Browser

2. You should see beautifully rendered markdown instead of raw text!

## Set `.md` Files to Open in Comet (Optional)

**macOS:**
- Right-click any `.md` file → "Get Info"
- Under "Open with:", select Comet Browser
- Click "Change All..."

**Windows:**
- Right-click any `.md` file → "Open with" → "Choose another app"
- Select Comet, check "Always use this app"
- Click OK

**Linux:**
```bash
xdg-mime default comet-browser.desktop text/markdown
```

## Troubleshooting

**Not rendering?**
- ✓ Did you enable "Allow access to file URLs"?
- ✓ Does the file end in `.md` or `.markdown`?
- ✓ Press F12 and check Console for errors

**Styling looks wrong?**
- Reload the extension: `chrome://extensions/` → refresh icon
- Hard refresh the file: `Ctrl+Shift+R`

---

That's it! Enjoy your beautifully rendered Markdown files. 📖✨
