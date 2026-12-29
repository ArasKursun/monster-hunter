import { MapPin, X } from "lucide-react";

// The card that opens under the Bookmarks button.
export default function BookmarksMenu({ bookmarks, onOpen, onRemove, onClose }) {
  return (
    <div className="w-72 rounded-xl bg-raised p-2 text-fg shadow-lg">
      <div className="flex items-center justify-between px-2 py-1.5">
        <h2 className="text-sm font-semibold">Bookmarks</h2>
        <button
          type="button"
          onClick={onClose}
          className="grid size-7 cursor-pointer place-items-center rounded-full text-muted transition hover:bg-field"
          aria-label="Close bookmarks"
        >
          <X size={16} />
        </button>
      </div>

      {bookmarks.length === 0 ? (
        <p className="px-2 pt-1 pb-3 text-sm text-subtle">
          No bookmarks yet. Open a shop and tap the bookmark icon to save it.
        </p>
      ) : (
        <ul className="max-h-80 overflow-y-auto">
          {bookmarks.map((bookmark) => (
            <li key={bookmark.id} className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => onOpen(bookmark)}
                className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 rounded-lg px-2 py-2 text-left text-sm transition hover:bg-field"
              >
                <MapPin size={16} className="shrink-0 text-accent" />
                <span className="truncate">{bookmark.name}</span>
              </button>
              <button
                type="button"
                onClick={() => onRemove(bookmark.id)}
                className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-full text-subtle transition hover:bg-red-600 hover:text-white"
                aria-label={`Remove bookmark ${bookmark.name}`}
              >
                <X size={14} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
