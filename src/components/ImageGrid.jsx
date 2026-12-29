import MonsterImage from "./MonsterImage";

export default function ImageGrid({ monsters, onSelectMonster, onDeleteMonster }) {
  return (
    <div className="grid grid-cols-5 max-h-75 overflow-y-scroll gap-4">
      {monsters.map((monster) => (
        <MonsterImage
          data={monster}
          handleClick={onSelectMonster}
          onDelete={() => onDeleteMonster(monster.id)}
          key={monster.id}
        />
      ))}
    </div>
  );
}
