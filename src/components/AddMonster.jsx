import { useState } from "react";
import LabelAndInput from "./LabelAndInput";

export default function AddMonster({
  location,
  addMonsterPlace,
  setMonsterPlaces,
  selectedLocation,
}) {
  const [monsterName, setMonsterName] = useState("");
  const [monsterImage, setMonsterImage] = useState("");
  const [monsterImageCredit, setMonsterImageCredit] = useState("");
  const canSubmit = monsterName.trim() && monsterImage.trim();

  function handleSubmit(e) {
    e.preventDefault();

    if (!canSubmit) return;
    if (!location) addMonsterPlace();

    const newMonster = {
      name: monsterName,
      image: monsterImage,
      imageCredit: monsterImageCredit,
      id: crypto.randomUUID(),
    };

    setMonsterPlaces((mps) =>
      mps.map((mp) => {
        if (mp.id !== selectedLocation.id) return mp;

        return {
          ...mp,
          monsters: [...mp.monsters, newMonster],
        };
      }),
    );

    setMonsterName("");
    setMonsterImage("");
    setMonsterImageCredit("");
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
        Add
      </button>
    </form>
  );
}
