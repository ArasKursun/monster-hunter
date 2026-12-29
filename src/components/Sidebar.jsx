import { useState } from "react";
import ImageGrid from "./ImageGrid";
import MonsterData from "./MonsterData";
import AddMonster from "./AddMonster";
import { X } from "lucide-react";
import { useMonsters } from "../hooks/useMonsters";

export default function Sidebar({ selectedLocation, setSelectedLocation }) {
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

  let monstersSection;
  if (isLoading) {
    monstersSection = (
      <p className="p-4 text-center text-zinc-500">Loading monsters...</p>
    );
  } else if (monsters.length > 0) {
    monstersSection = (
      <ImageGrid
        monsters={monsters}
        onSelectMonster={setSelectedMonsterId}
        onDeleteMonster={deleteMonster}
      />
    );
  } else {
    monstersSection = (
      <p className="text-2xl p-4 font-medium text-center">
        No monsters have been reported here. Be the first to do so!
      </p>
    );
  }

  return (
    <aside className="flex flex-col gap-10 justify-between p-5 pt-12 relative max-w-screen">
      <button
        className="absolute top-3 right-3 cursor-pointer"
        onClick={() => setSelectedLocation(null)}
      >
        <X size={30} />
      </button>
      {monstersSection}
      {error && <p className="text-center text-red-600">{error}</p>}
      {selectedMonster && (
        <MonsterData
          selectedMonster={selectedMonster}
          onSave={handleSave}
          key={selectedMonsterId}
        />
      )}
      <AddMonster onAdd={addMonster} />
    </aside>
  );
}
