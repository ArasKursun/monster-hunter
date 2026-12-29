import { Trash2 } from "lucide-react";

export default function MonsterImage({ data, handleClick, onDelete }) {
  return (
    <figure className="group relative">
      <img
        src={data.image}
        alt={data.description || "A photo of Monster Energy"}
        className="rounded-lg w-full cursor-pointer"
        onClick={() => handleClick(data.id)}
      />
      <button
        onClick={onDelete}
        className="absolute -bottom-1 -right-3 opacity-0 group-hover:opacity-100 rounded-full bg-white p-1 cursor-pointer pointer-coarse:opacity-100"
        aria-label={`Delete ${data.name}`}
      >
        <Trash2 size={24} className="text-red-600" />
      </button>
    </figure>
  );
}
