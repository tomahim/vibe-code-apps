const KEY = "chess-lessons-progress-v1";

export function loadProgress() {
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export function saveProgress(progress) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(progress));
  } catch {
    // Private browsing or a full quota: progress stays in memory for this visit.
  }
}

export function markDone(progress, lessonId) {
  return { ...progress, [lessonId]: { done: true, at: new Date().toISOString() } };
}

export function resetProgress() {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    // Nothing to clear.
  }
}
