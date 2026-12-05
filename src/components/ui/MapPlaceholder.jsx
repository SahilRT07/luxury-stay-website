import { MapPin } from 'lucide-react';
import './MapPlaceholder.css';

/** Stand-in for an interactive map. Replace with a real map embed per client. */
export default function MapPlaceholder({ place, label, note }) {
  return (
    <div className="map-card" role="img" aria-label={`${label} for the hotel location`}>
      <div className="map-card__panel">
        <MapPin className="map-card__pin" size={32} strokeWidth={1.25} aria-hidden="true" />
        <p className="map-card__place">{place}</p>
        <p className="map-card__label">{label}</p>
        <p className="map-card__note">{note}</p>
      </div>
    </div>
  );
}