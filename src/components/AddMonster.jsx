import { useState } from "react";
import LabelAndInput from "./LabelAndInput";

export default function AddMonster({ onAdd }) {
  const [monsterName, setMonsterName] = useState("");
  const [monsterImage, setMonsterImage] = useState("");
  const [monsterImageCredit, setMonsterImageCredit] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const canSubmit = monsterName.trim() && monsterImage.trim() && !isSaving;

  async function handleSubmit(e) {
    e.preventDefault();
    if (!canSubmit) return;

    setIsSaving(true);
    const added = await onAdd({
      name: monsterName.trim(),
      image: monsterImage.trim(),
      imageCredit: monsterImageCredit.trim(),
    });
    setIsSaving(false);

    // Only clear the form if it worked, so nothing typed is lost on an error.
    if (added) {
      setMonsterName("");
      setMonsterImage("");
      setMonsterImageCredit("");
    }
  }

  return (
    <form className="flex gap-4 flex-col" onSubmit={handleSubmit}>
      <h2 className="text-3xl text-center font-bold text-zinc-900">
        Add Monster
      </h2>
      <LabelAndInput value={monsterName} setValue={setMonsterName}>
        Name
      </LabelAndInput>
      <LabelAndInput value={monsterImage} setValue={setMonsterImage}>
        Image URL
      </LabelAndInput>
      <LabelAndInput
        value={monsterImageCredit}
        setValue={setMonsterImageCredit}
      >
        Image Credit
      </LabelAndInput>
      <button
        type="submit"
        className="rounded-md bg-blue-600 px-8 py-2 font-semibold text-white hover:bg-blue-700 cursor-pointer disabled:bg-zinc-400 disabled:cursor-not-allowed"
        disabled={!canSubmit}
      >
        {isSaving ? "Adding..." : "Add"}
      </button>
    </form>
  );
}
