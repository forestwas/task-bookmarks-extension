function getTaskIdFromUrl() {
    const params = new URLSearchParams(window.location.search);
    return params.get("id");
  }
  
  function showStatus(msg, isError = false) {
    const el = document.getElementById("status");
    el.textContent = msg;
    el.classList.toggle("error", !!isError);
  }
  
  function loadTask(taskId) {
    if (!taskId) {
      document.getElementById("taskTitle").textContent = "Task not found";
      showStatus("Missing task id in URL.", true);
      return;
    }
  
    const key = "task_" + taskId;
  
    chrome.storage.local.get([key], (result) => {
      const task = result[key];
  
      if (!task) {
        document.getElementById("taskTitle").textContent = "Task not found";
        showStatus("Could not load this task. It may have been removed.", true);
        return;
      }
  
      const titleEl = document.getElementById("taskTitle");
      const metaEl = document.getElementById("taskMeta");
      const notesArea = document.getElementById("notesArea");
      const sourceInput = document.getElementById("sourceInput");
      const openSourceBtn = document.getElementById("openSourceBtn");
      const saveBtn = document.getElementById("saveNotesBtn");
  
      // detect platform
      const isMac = navigator.platform.toUpperCase().includes("MAC");
      saveBtn.textContent = isMac
        ? "Save changes (⌘+S)"
        : "Save changes (Ctrl+S)";
  
      titleEl.textContent = task.title || "Untitled task";
  
      const created = task.createdAt
        ? new Date(task.createdAt).toLocaleString()
        : "";
      const updated = task.updatedAt
        ? new Date(task.updatedAt).toLocaleString()
        : "";
  
      let metaText = "";
      if (created) metaText += `Created: ${created}`;
      if (updated) metaText += metaText ? ` · Updated: ${updated}` : `Updated: ${updated}`;
      metaEl.textContent = metaText || "No metadata available.";
  
      notesArea.value = task.notes || "";
      sourceInput.value = task.sourceUrl || "";
  
      function updateOpenSourceButtonState() {
        const url = sourceInput.value.trim();
        openSourceBtn.disabled = !url;
      }
  
      updateOpenSourceButtonState();
  
      openSourceBtn.addEventListener("click", () => {
        const url = sourceInput.value.trim();
        if (!url) {
          showStatus("No source link to open.", true);
          return;
        }
        const finalUrl = /^https?:\/\//i.test(url) ? url : "https://" + url;
        window.open(finalUrl, "_blank", "noopener,noreferrer");
      });
  
      // save button handler: saves notes + source link
      saveBtn.addEventListener("click", () => {
        const newNotes = notesArea.value;
        const newSource = sourceInput.value.trim();
  
        const updatedTask = {
          ...task,
          notes: newNotes,
          sourceUrl: newSource,
          updatedAt: new Date().toISOString()
        };
  
        chrome.storage.local.set({ [key]: updatedTask }, () => {
          if (chrome.runtime.lastError) {
            showStatus("Could not save changes.", true);
            return;
          }
          updateOpenSourceButtonState();
          showStatus("Saved.");
          setTimeout(() => {
            showStatus("");
          }, 1200);
        });
      });
  
      // ctrl/cmd + s to save notes + source
      document.addEventListener("keydown", (event) => {
        const isCmdOrCtrl = event.metaKey || event.ctrlKey;
        if (isCmdOrCtrl && event.key.toLowerCase() === "s") {
          event.preventDefault();
          saveBtn.click();
        }
      });
  
      // update open button enabled/disabled as user edits
      sourceInput.addEventListener("input", updateOpenSourceButtonState);
    });
  }
  
  document.addEventListener("DOMContentLoaded", () => {
    const taskId = getTaskIdFromUrl();
    loadTask(taskId);
  });