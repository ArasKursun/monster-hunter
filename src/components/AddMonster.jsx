import { useState } from "react";
import LabelAndInput from "./LabelAndInput";
import SectionHeading from "./SectionHeading";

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
    <section className="rounded-xl bg-raised p-5 shadow-sm">
      <SectionHeading>Spotted one?</SectionHeading>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <LabelAndInput
          value={monsterName}
          setValue={setMonsterName}
          placeholder="e.g. Ultra White"
        >
          Name
        </LabelAndInput>
        <LabelAndInput
          type="url"
          value={monsterImage}
          setValue={setMonsterImage}
          placeholder="https://..."
        >
          Image URL
        </LabelAndInput>
        <LabelAndInput
          value={monsterImageCredit}
          setValue={setMonsterImageCredit}
          placeholder="e.g. Open Food Facts"
          optional
        >
          Image credit
        </LabelAndInput>
        <button
          type="submit"
          className="mt-1 cursor-pointer rounded-lg bg-brand px-5 py-3 font-semibold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:bg-field disabled:text-subtle"
          disabled={!canSubmit}
        >
          {isSaving ? "Adding..." : "Add monster"}
        </button>
      </form>
    </section>
  );
}
