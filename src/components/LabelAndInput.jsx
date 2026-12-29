export default function LabelAndInput({
  value,
  setValue,
  children,
  type = "text",
  placeholder,
  optional = false,
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="px-1 text-sm font-medium text-muted">
        {children}
        {optional && <span className="font-normal text-subtle"> (optional)</span>}
      </span>
      {/* A filled field: no border, the background does the work */}
      <input
        type={type}
        placeholder={placeholder}
        className="w-full rounded-lg bg-field px-3 py-2.5 text-fg placeholder:text-subtle focus:ring-2 focus:ring-accent focus:outline-none"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
    </label>
  );
}
