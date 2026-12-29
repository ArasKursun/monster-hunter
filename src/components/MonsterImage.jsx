import { X } from "lucide-react";

export default function MonsterImage({ data, isSelected, handleClick, onDelete }) {
  return (
    <figure className="group relative">
      <button
        type="button"
        onClick={() => handleClick(data.id)}
        aria-pressed={isSelected}
        className={`block w-full cursor-pointer rounded-lg bg-field p-2 ring-2 transition ${
          isSelected ? "ring-accent" : "ring-transparent"
        }`}
      >
        {/* object-contain shows the whole photo instead of cropping it */}
        <img
          src={data.image}
          alt={data.name}
          className="aspect-[3/4] w-full object-contain"
        />
      </button>
      <figcaption className="mt-1.5 truncate px-1 text-xs font-medium text-muted">
        {data.name}
      </figcaption>
      <button
        type="button"
        onClick={onDelete}
        className="absolute -top-1.5 -right-1.5 grid size-7 cursor-pointer place-items-center rounded-full bg-raised text-muted opacity-0 shadow-md transition group-hover:opacity-100 hover:bg-red-600 hover:text-white pointer-coarse:opacity-100"
        aria-label={`Delete ${data.name}`}
      >
        <X size={14} strokeWidth={2.5} />
      </button>
    </figure>
  );
}
