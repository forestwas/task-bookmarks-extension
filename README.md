# 📚 Task Bookmarks Extension

**Turn your tasks into bookmarks. Because why not?** 🎯

[![Version](https://img.shields.io/badge/version-3.0-blue.svg)](https://github.com/forestwas/task-bookmarks-extension)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Chrome Web Store](https://img.shields.io/badge/Chrome-Extension-orange.svg)](https://chrome.google.com/webstore)

---

## What Is This Thing?

Have you ever thought: "I wish my tasks could live in my bookmarks bar"? No? Well, now they can anyway!

This Chrome extension lets you create tasks that appear as bookmarks in your browser. Click a bookmark, and boom goes the dynamite! You see your task with notes and links. It's like having a to-do list that lives in your bookmarks. Simple, clean, and actually useful.

### 🎬 See It In Action
Check out this [demo on X/Twitter](https://x.com/rotudam/status/1992580943316414913) to see the extension in action!

---

## Why It's Awesome
- **100% keyboard-friendly** - You never need to touch your mouse. Open, create, save, close—everything works with keyboard shortcuts. Perfect for power users who hate reaching for the mouse!
- **Always in your face** - Tasks appear right in your bookmark bar, so they're always visible. No need to open a separate app or remember to check a list. Your tasks stare at you from the top of your browser until you deal with them. No hiding, no forgetting!

## ✨ Features

### Create Tasks Fast
- **Quick task creation** with a name, notes, and optional source link
- **Auto-capture current tab** if you don't specify a link
- **Organize by category** using your existing bookmark folders
- **Dark theme** because your eyes will thank you

### View & Edit Tasks
- Click any task bookmark to open it
- Edit notes and source links anytime
- See when tasks were created and last updated
- Open source links with one click

### Keyboard Shortcuts (Because Speed Matters)
- **⌘⇧K / Ctrl+Shift+K** - Open the popup (create new task)
- **⌘↵ / Ctrl+Enter** - Save task (works from anywhere in the popup)
- **Esc** - Close popup
- **⌘S / Ctrl+S** - Save changes when viewing/editing a task


---

## 🚀 How to Install

### Option 1: Install from GitHub (Recommended)

1. **Clone or download this repository:**
   ```bash
   git clone https://github.com/forestwas/task-bookmarks-extension.git
   ```
   Or click the green "Code" button and download as ZIP, then extract it.

2. **Make sure all files are in one folder** (you should see `manifest.json`, `popup.html`, etc.)

### Option 2: Install from Chrome Web Store
*(Coming soon - or add your Chrome Web Store link here)*

---

### Load It in Chrome
1. Open Chrome and go to `chrome://extensions/`
2. Turn on **Developer mode** (toggle in the top-right corner)
3. Click **Load unpacked**
4. Select the folder where you put the extension files
5. Done! You should see "Task Bookmarks" in your extensions list

### Pin It (Optional but Recommended)
1. Click the puzzle piece icon (🧩) in Chrome's toolbar
2. Find "Task Bookmarks" and click the pin icon
3. Now you can access it quickly from your toolbar

---

## 📖 How to Use

### Creating a Task

1. **Open the extension** by clicking its icon or pressing `⌘⇧K` (Mac) / `Ctrl+Shift+K` (Windows/Linux)

2. **Fill in the form:**
   - **Task**: Give your task a name (required)
   - **Notes**: Add any notes or details (optional)
   - **Source link**: Leave empty to use the current tab, or paste a URL
   - **Category**: Choose a folder from your bookmark bar, or leave as "No category" to add to the bookmark bar directly

3. **Save it:**
   - Click "Save task" button, OR
   - Press `⌘↵` (Mac) / `Ctrl+Enter` (Windows/Linux), OR
   - Just press `Enter` (if you're not typing in the notes field)

4. **Done!** The task appears as a bookmark. The popup closes automatically.

### Viewing and Editing Tasks

1. **Click any task bookmark** in your bookmark bar or folder

2. **You'll see:**
   - Task title
   - Creation and update dates
   - Notes field (editable)
   - Source link field (editable)

3. **Make changes:**
   - Edit notes or source link
   - Click "Save changes" or press `⌘S` / `Ctrl+S`
   - Click "Open source link" to visit the linked page

### Organizing Tasks

- **Use categories**: Create folders in your bookmark bar, and they'll appear in the category dropdown
- **Folders move to top**: When you add a task to a folder, that folder moves to the top of your bookmark bar (handy!)
- **No category**: Tasks without a category go directly to the bookmark bar

---

## 🎨 What It Looks Like

- **Dark theme** with a clean, modern design
- **Smooth animations** and hover effects
- **Responsive layout** that works on different screen sizes
- **Platform-aware shortcuts** (shows ⌘ on Mac, Ctrl on Windows/Linux)

---

## 🔧 Technical Details

### Permissions Used
- **`bookmarks`** - To create and manage task bookmarks
- **`tabs`** - To get the current tab URL when creating tasks
- **`storage`** - To save task data (notes, links, dates)

### How It Works
1. Tasks are stored in Chrome's local storage with keys like `task_<id>`
2. Each bookmark points to `task.html` with a unique task ID in the URL
3. When you click a bookmark, it loads the task data and displays it
4. All data stays on your computer (nothing is sent to the internet)

### File Structure
```
task-bookmarks-extension/
├── manifest.json      # Extension configuration
├── popup.html         # The form for creating tasks
├── popup.js           # Logic for creating tasks
├── task.html          # The page that shows when you click a task
└── task.js            # Logic for viewing/editing tasks
```

---

## 💡 Tips & Tricks

- **Keyboard-only workflow**: Never touch your mouse! `⌘⇧K` → type task → `Enter` → done. You can navigate everything with Tab, Enter, and Esc. Pure keyboard bliss!
- **Quick capture**: Press `⌘⇧K`, type task name, press Enter. Done in 2 seconds!
- **Always visible**: Since tasks live in your bookmark bar, they're always right there. No "out of sight, out of mind" problem here!
- **Current tab**: Leave "Source link" empty to automatically use the page you're on
- **Organize later**: You can always move bookmarks to folders manually in Chrome
- **Multiple notes**: The notes field supports multiple lines, so write as much as you want
- **Source links**: You can add or update source links later when viewing a task

---

## 🐛 Troubleshooting

### "Bookmark bar not found"
- Make sure your bookmark bar is visible (View → Show Bookmarks Bar, or `⌘⇧B` / `Ctrl+Shift+B`)
- Try refreshing the extension or reloading the popup

### Task bookmark doesn't open
- Make sure the extension is enabled in `chrome://extensions/`
- Try reloading the extension
- Check if the task still exists (it might have been deleted)

### Can't save task
- Make sure you entered a task name (it's required)
- Check if Chrome storage is working (try clearing browser cache if needed)

### Keyboard shortcuts don't work
- Make sure the popup is focused (click inside it)
- On Mac, use ⌘ (Command), not Ctrl
- On Windows/Linux, use Ctrl

---

## 📝 Version

**Current version: 3.0**

---

## 🤔 FAQ

**Q: Can I sync tasks across devices?**  
A: Not automatically. Tasks are stored locally. But you can use Chrome's sync for bookmarks, which will sync the bookmark itself (though the task data stays local).

**Q: What happens if I delete a bookmark?**  
A: The bookmark is removed, but the task data might still be in storage. The extension doesn't automatically clean up orphaned data.

**Q: Can I export my tasks?**  
A: Not built-in, but you can access Chrome's storage via developer tools if you need to export data.

**Q: Does this work in other browsers?**  
A: Currently, it's built for Chrome/Chromium browsers. It might work in Edge, Brave, or other Chromium-based browsers.

**Q: Is my data private?**  
A: Yes! Everything is stored locally on your computer. Nothing is sent to any server.

---

## 🎉 Enjoy!

Now go create some tasks and turn your bookmark bar into a productivity powerhouse. Or just use it to remember random things. Either way, it's your browser, your tasks, your life.

**Happy tasking!** ✨

---

---

## 🤝 Contributing

Contributions are welcome! Whether it's fixing bugs, adding features, improving documentation, or just suggesting ideas—we'd love to have your help.

### How to Contribute

1. **Fork the repository** (click the Fork button at the top)
2. **Create a branch** for your changes (`git checkout -b feature/amazing-feature`)
3. **Make your changes** and test them
4. **Commit your changes** (`git commit -m 'Add some amazing feature'`)
5. **Push to your branch** (`git push origin feature/amazing-feature`)
6. **Open a Pull Request** and describe what you changed

### Reporting Issues

Found a bug? Have a suggestion? [Open an issue](https://github.com/forestwas/task-bookmarks-extension/issues) and let us know!

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

In simple terms: you can use, modify, and distribute this code however you want. Just keep the license notice if you redistribute it. That's it!

---

## 🙏 Acknowledgments

- Built for people who want their tasks to stop hiding from them
- Inspired by the simple idea that bookmarks can be more than just links
- Thanks to all the keyboard warriors who inspired the keyboard-first design

---

*Made with ❤️ and probably too much coffee*

**Star this repo if you find it useful! ⭐**
