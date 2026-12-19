export default function LabelAndInput({ value, setValue, children }) {
  return (
    <label className="text-zinc-700 font-medium flex justify-between items-center">
      {children}

      <input
        className="rounded-md border border-zinc-400 px-1 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
    </label>
  );
}
