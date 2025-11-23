let bookmarkBarId = null;

// find the bookmark bar (usually id "1")
function findBookmarkBar(treeRoot) {
  const rootChildren = treeRoot.children || [];
  for (const node of rootChildren) {
    if (node.id === "1") return node;
    if (
      node.title === "Bookmarks bar" ||
      node.title === "Bookmark Bar" ||
      node.title === "Bookmarks Bar"
    ) {
      return node;
    }
  }
  return rootChildren[0] || null;
}

function loadCategories() {
  const categorySelect = document.getElementById("category");

  chrome.bookmarks.getTree((tree) => {
    const root = tree[0];
    const bar = findBookmarkBar(root);

    if (!bar) {
      document.getElementById("status").textContent =
        "Bookmark bar not found.";
      return;
    }

    bookmarkBarId = bar.id;

    const folders = (bar.children || []).filter((n) => !n.url);

    folders.forEach((folder) => {
      const option = document.createElement("option");
      option.value = folder.id;
      option.textContent = folder.title || "(Unnamed folder)";
      categorySelect.appendChild(option);
    });
  });
}

function showStatus(msg, isError = false) {
  const el = document.getElementById("status");
  el.textContent = msg;
  el.classList.toggle("error", !!isError);
}

// simple id generator
function generateTaskId() {
  return (
    Date.now().toString(36) +
    Math.random().toString(36).slice(2, 8)
  );
}

function createBookmarkForTask(taskName, taskId, folderId) {
  if (!bookmarkBarId) {
    showStatus("Bookmark bar ID not found.", true);
    return;
  }

  const taskUrl = chrome.runtime.getURL("task.html") + "?id=" + encodeURIComponent(taskId);

  if (!folderId) {
    chrome.bookmarks.create(
      {
        parentId: bookmarkBarId,
        title: taskName,
        url: taskUrl,
        index: 0
      },
      () => showStatus("Task saved and bookmarked.")
    );
  } else {
    chrome.bookmarks.create(
      {
        parentId: folderId,
        title: taskName,
        url: taskUrl,
        index: 0
      },
      () => {
        chrome.bookmarks.move(
          folderId,
          { parentId: bookmarkBarId, index: 0 },
          () => showStatus("Task saved. Folder moved to top.")
        );
      }
    );
  }
}

function saveTaskToStorage(taskObj, folderId) {
  const key = "task_" + taskObj.id;

  chrome.storage.local.set({ [key]: taskObj }, () => {
    if (chrome.runtime.lastError) {
      showStatus("Could not save task.", true);
      return;
    }

    createBookmarkForTask(taskObj.title, taskObj.id, folderId);

    setTimeout(() => {
      window.close();
    }, 350);
  });
}

function onSaveClick() {
  const taskName = document.getElementById("taskName").value.trim();
  const customUrl = document.getElementById("taskUrl").value.trim();
  const notes = document.getElementById("taskNotes").value.trim();
  const folderId = document.getElementById("category").value;

  if (!taskName) {
    showStatus("Please enter a task name.", true);
    return;
  }

  const continueWithSourceUrl = (sourceUrl) => {
    const now = new Date().toISOString();
    const id = generateTaskId();

    const taskObj = {
      id,
      title: taskName,
      sourceUrl: sourceUrl || "",
      notes,
      createdAt: now,
      updatedAt: now
    };

    saveTaskToStorage(taskObj, folderId);
  };

  if (customUrl) {
    continueWithSourceUrl(customUrl);
  } else {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const url = tabs[0]?.url || "";
      continueWithSourceUrl(url);
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  loadCategories();

  const taskInput = document.getElementById("taskName");
  const saveBtn = document.getElementById("saveBtn");
  const comboSaveLabel = document.getElementById("comboSaveLabel");
  const openShortcutLabel = document.getElementById("openShortcutLabel");

  // detect platform (mac vs others)
  const isMac = navigator.platform.toUpperCase().includes("MAC");

if (isMac) {
  saveBtn.textContent = "Save task (⌘+↵)";
  if (comboSaveLabel) comboSaveLabel.textContent = "⌘+↵";
  if (openShortcutLabel) openShortcutLabel.textContent = "⌘+⇧+K";
} else {
  saveBtn.textContent = "Save task (Ctrl+Enter)";
  if (comboSaveLabel) comboSaveLabel.textContent = "Ctrl+Enter";
  if (openShortcutLabel) openShortcutLabel.textContent = "Ctrl+Shift+K";
}

  if (taskInput) {
    taskInput.focus();
    taskInput.select();
  }

  saveBtn.addEventListener("click", onSaveClick);

  document.addEventListener("keydown", (event) => {
    const active = document.activeElement;
    const isInTextarea = active && active.tagName === "TEXTAREA";
    const isCmdOrCtrl = event.metaKey || event.ctrlKey;

    // Cmd+Enter / Ctrl+Enter => save from anywhere (including notes)
    if (event.key === "Enter" && isCmdOrCtrl) {
      event.preventDefault();
      onSaveClick();
      return;
    }

    // plain Enter => save, but not while typing in notes
    if (event.key === "Enter" && !isInTextarea) {
      event.preventDefault();
      onSaveClick();
      return;
    }

    // Esc => close popup
    if (event.key === "Escape" || event.key === "Esc") {
      event.preventDefault();
      window.close();
    }
  });
});