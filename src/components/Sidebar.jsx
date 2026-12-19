import { useEffect, useState } from "react";
import ImageGrid from "./ImageGrid";
import MonsterData from "./MonsterData";
import AddMonster from "./AddMonster";
import {X} from 'lucide-react';

export default function Sidebar({ selectedLocation, setSelectedLocation }) {
  const [selectedMonsterId, setSelectedMonsterId] = useState(null);

  const [monsterPlaces, setMonsterPlaces] = useState(() => {
    if (localStorage.getItem("monsterPlaces"))
      return JSON.parse(localStorage.getItem("monsterPlaces"));

    return [
      {
        name: "Lotterie Aubele",
        id: "51cd599f724c26274059d0b2936698114840f00103f9011d90c8290000000092030f4c6f74746572696520417562656c65",
        monsters: [
          {
            name: "OG",
            image:
              "https://images.openfoodfacts.org/images/products/506/033/563/2302/front_en.103.400.jpg",
            imageCredit: "Open Food Facts",
            id: "69215881-130f-4c5d-82ae-459e92afd366",
          },
          {
            name: "ULTRA WHITE",
            image:
              "https://images.openfoodfacts.org/images/products/506/033/563/5808/front_fr.62.400.jpg",
            imageCredit: "Open Food Facts",
            id: "b78ce5ae-47df-4691-8573-b5ad23811b2f",
          },
        ],
      },
      {
        name: "Rewe",
        id: "51f0b787ce7c2827405925ae635c71114840f00103f90194fbd5130000000092030452657765",
        monsters: [
          {
            name: "ULTRA WHITE",
            image:
              "https://images.openfoodfacts.org/images/products/506/033/563/5808/front_fr.62.400.jpg",
            imageCredit: "Open Food Facts",
            id: "835f70b0-4753-4579-a8c5-eef09794c343",
          },
        ],
      },
    ];
  });

  useEffect(() => {
    localStorage.setItem("monsterPlaces", JSON.stringify(monsterPlaces));
  }, [monsterPlaces]);

  function addMonsterPlace() {
    setMonsterPlaces((mps) => [...mps, { ...selectedLocation, monsters: [] }]);
  }

  // if (!selectedLocation)
  //   return (
  //     <p className="text-2xl p-4 font-medium text-center">
  //       No location selected
  //     </p>
  //   );

  if (!selectedLocation) return null;

  const location = monsterPlaces.find((mp) => mp.id === selectedLocation.id);
  const selectedMonster =
    location?.monsters.find((m) => m.id === selectedMonsterId) || null;

  return <aside className="flex flex-col gap-10 justify-between p-5 pt-12 relative max-w-screen">
      <button  className="absolute top-3 right-3 cursor-pointer" onClick={()=>setSelectedLocation(null)}>
        <X size={30} />
      </button>
      {location ? (
        <ImageGrid
          location={location}
          setSelectedMonsterId={setSelectedMonsterId}
          setMonsterPlaces={setMonsterPlaces}
        />
      ) : <p className="text-2xl p-4 font-medium text-center">No monsters have been reported here. Be the first to do so!</p>}
      {selectedMonster && (
        <MonsterData
          selectedMonster={selectedMonster}
          setSelectedMonsterId={setSelectedMonsterId}
          setMonsterPlaces={setMonsterPlaces}
          selectedLocation={selectedLocation}
          key={selectedMonsterId}
        />
      )}
      <AddMonster
        location={location}
        addMonsterPlace={addMonsterPlace}
        setMonsterPlaces={setMonsterPlaces}
        selectedLocation={selectedLocation}
      />
    </aside>;
}
