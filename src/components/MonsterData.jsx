import { useState } from "react";
import LabelAndInput from "./LabelAndInput";

export default function MonsterData({
  selectedMonster,
  setSelectedMonsterId,
  setMonsterPlaces,
  selectedLocation,
}) {
  const [monsterName, setMonsterName] = useState(selectedMonster.name);
  const [monsterImage, setMonsterImage] = useState(selectedMonster.image);
  const [monsterImageCredit, setMonsterImageCredit] = useState(
    selectedMonster.imageCredit,
  );
  const canSubmit =
    monsterName.trim() &&
    monsterImage.trim() &&
    (monsterName.trim() !== selectedMonster.name.trim() ||
      monsterImage.trim() !== selectedMonster.image.trim() ||
      monsterImageCredit.trim() !== selectedMonster.imageCredit.trim());

  function handleSubmit(e) {
    e.preventDefault();
    if (!canSubmit) return;

    const newMonster = {
      name: monsterName,
      image: monsterImage,
      imageCredit: monsterImageCredit,
      id: selectedMonster.id,
    };
    setMonsterPlaces((mps) =>
      mps.map((mp) => {
        if (mp.id !== selectedLocation.id) return mp;

        return {
          ...mp,
          monsters: mp.monsters.map((m) => {
            if (m.id !== newMonster.id) return m;
            return newMonster;
          }),
        };
      }),
    );

    setSelectedMonsterId(null);
  }

  return (
    <form className="flex gap-4 flex-col" onSubmit={handleSubmit}>
      <h2 className="text-3xl text-center font-bold text-zinc-900">
        Edit Monster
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
      {canSubmit && (
        <button
          type="submit"
          className="rounded-md bg-blue-600 px-8 py-2 font-semibold text-white hover:bg-blue-700 cursor-pointer"
        >
          Confirm Changes
        </button>
      )}
    </form>
  );
}
