import { useEffect, useState } from "react";

import Sidebar from "./components/Sidebar";
import Map from "./components/Map";

export default function App() {
  const [bounds, setBounds] = useState(null);
  const [locations, setLocations] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const showPanel = selectedLocation ? true : false;

  function handleSelectLocation(id) {
    setSelectedLocation(locations.find((l) => l.id === id));
  }

  useEffect(() => {
    if (!bounds) return;

    async function fetchLocations() {
      const params = new URLSearchParams({
        categories:
          "commercial.supermarket,commercial.convenience,commercial.kiosk,service.vehicle.fuel",
        filter: `rect:${bounds.toBBoxString()}`,
        limit: 100,
        apiKey: import.meta.env.VITE_GEOAPIFY_KEY,
      });

      try {
        const res = await fetch(`https://api.geoapify.com/v2/places?${params}`);
        if (!res.ok) throw new Error(`Geoapify error ${res.status}`);

        const data = await res.json();
        setLocations(
          data.features.map(({ properties }) => ({
            id: properties.place_id,
            name: properties.name ?? "Unnamed place",
            lat: properties.lat,
            lng: properties.lon,
          })),
        );
      } catch (err) {
        console.error(err);
      }
    }

    fetchLocations();
  }, [bounds]);

  return (
    <div className={selectedLocation ? 'grid grid-cols-[24rem_1fr] max-md:grid-cols-1' : 'grid grid-cols-1'}>
      <Sidebar selectedLocation={selectedLocation} setSelectedLocation={setSelectedLocation} />
      <div className={selectedLocation && 'max-md:hidden'}>
        <Map
          onBoundsChange={setBounds}
          showPanel={showPanel}
          locations={locations}
          onSelectLocation={handleSelectLocation}
          />
      </div>
    </div>
  );
}
