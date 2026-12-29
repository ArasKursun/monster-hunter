import { useState } from "react";
import LabelAndInput from "./LabelAndInput";
import SectionHeading from "./SectionHeading";

export default function MonsterData({ selectedMonster, onSave, onCancel }) {
  const [monsterName, setMonsterName] = useState(selectedMonster.name);
  const [monsterImage, setMonsterImage] = useState(selectedMonster.image);
  const [monsterImageCredit, setMonsterImageCredit] = useState(
    selectedMonster.imageCredit,
  );
  const [isSaving, setIsSaving] = useState(false);
  const canSubmit =
    !isSaving &&
    monsterName.trim() &&
    monsterImage.trim() &&
    (monsterName.trim() !== selectedMonster.name.trim() ||
      monsterImage.trim() !== selectedMonster.image.trim() ||
      monsterImageCredit.trim() !== selectedMonster.imageCredit.trim());

  async function handleSubmit(e) {
    e.preventDefault();
    if (!canSubmit) return;

    setIsSaving(true);
    await onSave({
      name: monsterName.trim(),
      image: monsterImage.trim(),
      imageCredit: monsterImageCredit.trim(),
    });
    setIsSaving(false);
  }

  return (
    <section className="rounded-xl bg-raised p-5 shadow-sm ring-2 ring-accent">
      <SectionHeading>Edit {selectedMonster.name}</SectionHeading>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <LabelAndInput value={monsterName} setValue={setMonsterName}>
          Name
        </LabelAndInput>
        <LabelAndInput type="url" value={monsterImage} setValue={setMonsterImage}>
          Image URL
        </LabelAndInput>
        <LabelAndInput
          value={monsterImageCredit}
          setValue={setMonsterImageCredit}
          optional
        >
          Image credit
        </LabelAndInput>
        <div className="mt-1 flex gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 cursor-pointer rounded-lg bg-field px-5 py-3 font-semibold text-fg transition hover:bg-line"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!canSubmit}
            className="flex-1 cursor-pointer rounded-lg bg-brand px-5 py-3 font-semibold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:bg-field disabled:text-subtle"
          >
            {isSaving ? "Saving..." : "Save"}
          </button>
        </div>
      </form>
    </section>
  );
}
