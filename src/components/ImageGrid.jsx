import MonsterImage from "./MonsterImage";

export default function ImageGrid({
  location,
  setSelectedMonsterId,
  setMonsterPlaces,
}) {
  return (
    <div className="grid grid-cols-5 max-h-75 overflow-y-scroll gap-4">
      {location.monsters.map((monster) => (
        <MonsterImage
          data={monster}
          handleClick={setSelectedMonsterId}
          setMonsterPlaces={setMonsterPlaces}
          location={location}
          key={monster.id}
        />
      ))}
    </div>
  );
}
