import MonsterImage from "./MonsterImage";

export default function ImageGrid({
  monsters,
  selectedMonsterId,
  onSelectMonster,
  onDeleteMonster,
}) {
  return (
    <div className="grid grid-cols-3 gap-3">
      {monsters.map((monster) => (
        <MonsterImage
          data={monster}
          isSelected={monster.id === selectedMonsterId}
          handleClick={onSelectMonster}
          onDelete={() => onDeleteMonster(monster.id)}
          key={monster.id}
        />
      ))}
    </div>
  );
}
