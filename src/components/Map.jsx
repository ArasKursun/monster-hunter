import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMapEvents,
  useMap,
} from "react-leaflet";
import { Bookmark, Locate } from "lucide-react";
import BookmarksMenu from "./BookmarksMenu";
import "../lib/leafletIcons";

export default function Map({
  onBoundsChange,
  showPanel,
  locations,
  onSelectLocation,
  bookmarks,
  onOpenBookmark,
  onRemoveBookmark,
}) {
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
      <MapControls
        bookmarks={bookmarks}
        onOpenBookmark={onOpenBookmark}
        onRemoveBookmark={onRemoveBookmark}
      />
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

const controlButton =
  "flex cursor-pointer items-center gap-2 rounded-lg bg-raised px-4 py-2.5 text-sm font-semibold text-fg shadow-lg transition hover:bg-field";

// The buttons floating over the map, and the bookmarks menu under them.
function MapControls({ bookmarks, onOpenBookmark, onRemoveBookmark }) {
  const map = useMap();
  const controlsRef = useRef(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Without this, clicks and scrolls on the controls also reach the map
  // underneath: scrolling the bookmark list would zoom the map, and
  // pressing a button could start dragging it.
  useEffect(() => {
    L.DomEvent.disableClickPropagation(controlsRef.current);
    L.DomEvent.disableScrollPropagation(controlsRef.current);
  }, []);

  function handleOpenBookmark(bookmark) {
    map.flyTo([bookmark.lat, bookmark.lng], 17, { duration: 1.5 });
    onOpenBookmark(bookmark);
    setIsMenuOpen(false);
  }

  return (
    <div
      ref={controlsRef}
      className="absolute top-3 right-3 z-[1000] flex flex-col items-end gap-2 max-md:right-auto max-md:left-1/2 max-md:-translate-x-1/2 max-md:items-center"
    >
      <div className="flex gap-2">
        <LocateMeButton />
        <button
          type="button"
          className={controlButton}
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-expanded={isMenuOpen}
        >
          <Bookmark size={18} className="text-accent" />
          Bookmarks
        </button>
      </div>
      {isMenuOpen && (
        <BookmarksMenu
          bookmarks={bookmarks}
          onOpen={handleOpenBookmark}
          onRemove={onRemoveBookmark}
          onClose={() => setIsMenuOpen(false)}
        />
      )}
    </div>
  );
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
      <button type="button" className={controlButton} onClick={handleLocate}>
        <Locate size={18} className="text-accent" />
        Locate me
      </button>
    )
  );
}
