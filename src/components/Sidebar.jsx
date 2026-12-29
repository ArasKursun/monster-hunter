import { useState } from "react";
import ImageGrid from "./ImageGrid";
import MonsterData from "./MonsterData";
import AddMonster from "./AddMonster";
import SectionHeading from "./SectionHeading";
import { Bookmark, X } from "lucide-react";
import { useMonsters } from "../hooks/useMonsters";

export default function Sidebar({
  selectedLocation,
  setSelectedLocation,
  isBookmarked,
  onToggleBookmark,
}) {
  const [selectedMonsterId, setSelectedMonsterId] = useState(null);
  const { monsters, isLoading, error, addMonster, updateMonster, deleteMonster } =
    useMonsters(selectedLocation);

  if (!selectedLocation) return null;

  const selectedMonster =
    monsters.find((m) => m.id === selectedMonsterId) || null;

  async function handleSave(changes) {
    const saved = await updateMonster(selectedMonster.id, changes);
    if (saved) setSelectedMonsterId(null);
  }

  let summary;
  if (isLoading) summary = "Loading monsters...";
  else if (monsters.length === 0) summary = "No monsters spotted yet";
  else if (monsters.length === 1) summary = "1 monster spotted";
  else summary = `${monsters.length} monsters spotted`;

  let monstersSection;
  if (isLoading) {
    monstersSection = <p className="text-sm text-subtle">Loading...</p>;
  } else if (monsters.length > 0) {
    monstersSection = (
      <ImageGrid
        monsters={monsters}
        selectedMonsterId={selectedMonsterId}
        onSelectMonster={setSelectedMonsterId}
        onDeleteMonster={deleteMonster}
      />
    );
  } else {
    monstersSection = (
      <p className="text-sm text-subtle">Seen one here? Add it below.</p>
    );
  }

  return (
    <aside className="flex h-screen flex-col overflow-y-auto bg-surface text-fg">
      {/* sticky keeps the close button reachable while scrolling */}
      <header className="sticky top-0 z-10 flex items-center justify-between bg-surface px-5 pt-5 pb-3">
        <p className="text-sm font-semibold text-accent">Monster Hunter</p>
        <div className="flex gap-2">
          <button
            className="grid size-10 cursor-pointer place-items-center rounded-full bg-raised text-fg shadow-sm transition hover:bg-field"
            onClick={onToggleBookmark}
            aria-pressed={isBookmarked}
            aria-label={isBookmarked ? "Remove bookmark" : "Bookmark this place"}
          >
            {/* Filled icon when saved, outline when not */}
            <Bookmark
              size={18}
              className={isBookmarked ? "text-accent" : ""}
              fill={isBookmarked ? "currentColor" : "none"}
            />
          </button>
          <button
            className="grid size-10 cursor-pointer place-items-center rounded-full bg-raised text-fg shadow-sm transition hover:bg-field"
            onClick={() => setSelectedLocation(null)}
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>
      </header>

      <div className="flex flex-col gap-4 px-4 pb-6">
        {/* One big title per screen, with a small detail line under it */}
        <div className="px-1 pb-2">
          <h1 className="text-3xl font-bold tracking-tight">
            {selectedLocation.name}
          </h1>
          <p className="mt-1 text-sm text-subtle">{summary}</p>
        </div>

        <section className="rounded-xl bg-raised p-5 shadow-sm">
          <SectionHeading>Spotted here</SectionHeading>
          {monstersSection}
        </section>

        {error && (
          <p className="rounded-lg bg-danger-bg px-4 py-3 text-sm text-danger-fg">
            {error}
          </p>
        )}

        {selectedMonster && (
          <MonsterData
            selectedMonster={selectedMonster}
            onSave={handleSave}
            onCancel={() => setSelectedMonsterId(null)}
            key={selectedMonsterId}
          />
        )}

        <AddMonster onAdd={addMonster} />
      </div>
    </aside>
  );
}
