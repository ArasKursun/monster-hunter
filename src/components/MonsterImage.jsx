import { Trash2 } from "lucide-react";

export default function MonsterImage({
  data,
  handleClick,
  setMonsterPlaces,
  location,
}) {
  function handleDelete() {
    setMonsterPlaces((mps) =>
      mps.map((mp) => {
        if (mp.id !== location.id) return mp;
        return {
          ...mp,
          monsters: mp.monsters.filter((m) => m.id !== data.id),
        };
      }),
    );
  }

  return (
    <figure className="group relative">
      <img
        src={data.image}
        alt={data.description || "A photo of Monster Energy"}
        className="rounded-lg w-full cursor-pointer"
        onClick={() => handleClick(data.id)}
      />
      <button
        onClick={handleDelete}
        className="absolute -bottom-1 -right-3 opacity-0 group-hover:opacity-100 rounded-full bg-white p-1 cursor-pointer pointer-coarse:opacity-100"
        aria-label={`Delete ${data.name}`}
      >
        <Trash2 size={24} className="text-red-600" />
      </button>
    </figure>
  );
}
