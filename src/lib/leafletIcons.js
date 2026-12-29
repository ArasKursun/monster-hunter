import L from "leaflet";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

// Leaflet normally works out where its pin images are by reading a path
// from its CSS. In the production build, Vite inlines those small images
// into the CSS, the detection fails, and every pin shows as a broken image.
// Importing the images gives us their final URLs, and we hand them to Leaflet.
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});
