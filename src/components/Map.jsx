import { useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMapEvents,
  useMap,
} from "react-leaflet";
import { Locate } from "lucide-react";

export default function Map({ onBoundsChange, showPanel, locations, onSelectLocation }) {
  return (
    <MapContainer
      center={[48.137154, 11.576124]}
      zoom={18}
      className="h-screen"
    >
      <TileLayer
        attribution='Powered by <a href="https://www.geoapify.com/">Geoapify</a> | &copy; <a href="https://openmaptiles.org/">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url={`https://maps.geoapify.com/v1/tile/klokantech-basic/{z}/{x}/{y}.png?apiKey=${import.meta.env.VITE_GEOAPIFY_KEY}`}
      />
      {locations.map((location) => (
        <Marker
          position={[location.lat, location.lng]}
          key={location.id}
          eventHandlers={{ click: () => onSelectLocation(location.id) }}
        >
          <Popup autoClose={false} autoPan={false}>{location.name}</Popup>
        </Marker>
      ))}
      <MapEvents onBoundsChange={onBoundsChange} showPanel={showPanel} />
      <LocateMeButton />
    </MapContainer>
  );
}

function MapEvents({ onBoundsChange, showPanel }) {
  const map = useMapEvents({
    moveend: () => onBoundsChange(map.getBounds()),
  });

  useEffect(() => onBoundsChange(map.getBounds()), [map, onBoundsChange]);
  useEffect(()=>{map.invalidateSize()},[map,showPanel]);
  return null;
}

function LocateMeButton() {
  const canLocate = navigator.geolocation;
  const map = useMap();

  const handleLocate = function () {
    navigator.geolocation.getCurrentPosition(
      (pos) =>
        map.flyTo([pos.coords.latitude, pos.coords.longitude], 16, {
          duration: 2,
        }),
      () =>
        alert(
          "You need to enable Geolocation to locate yourself! Click the button on the left of the URL to open up the menu and enable it there.",
        ),
    );
  };

  return (
    canLocate && (
      <button
        className="absolute md:top-3 md:right-3 max-md:top-3 max-md:left-1/2 max-md:-translate-x-1/2 z-[1000] rounded-full bg-white p-2 shadow-md hover:bg-zinc-100 cursor-pointer flex items-center gap-2 text-xl font-semibold"
        onClick={handleLocate}
      >
        <Locate size={35} />
        <span className="">Locate Me</span>
      </button>
    )
  );
}
