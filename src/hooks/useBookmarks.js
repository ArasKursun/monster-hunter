import { useEffect, useState } from "react";

const STORAGE_KEY = "monster-hunter:bookmarks";

// Bookmarks are personal, so they live in this browser's Local Storage,
// not in the shared database.
function loadBookmarks() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
  } catch {
    // Broken or edited data shouldn't crash the app: start empty instead.
    return [];
  }
}

export function useBookmarks() {
  // Passing the function (not calling it) means Local Storage is only read on the first render.
  const [bookmarks, setBookmarks] = useState(loadBookmarks);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));
  }, [bookmarks]);

  function isBookmarked(id) {
    return bookmarks.some((b) => b.id === id);
  }

  // Saves only what's needed to show the place in the list and fly back to it.
  function toggleBookmark(place) {
    setBookmarks((current) =>
      current.some((b) => b.id === place.id)
        ? current.filter((b) => b.id !== place.id)
        : [
            ...current,
            { id: place.id, name: place.name, lat: place.lat, lng: place.lng },
          ],
    );
  }

  function removeBookmark(id) {
    setBookmarks((current) => current.filter((b) => b.id !== id));
  }

  return { bookmarks, isBookmarked, toggleBookmark, removeBookmark };
}
