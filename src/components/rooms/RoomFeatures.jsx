import { featureCatalog } from '../../data/roomFeatures';
import './RoomFeatures.css';

export default function RoomFeatures({ keys }) {
  return (
    <ul className="room-features list-reset">
      {keys.map((key) => {
        const feature = featureCatalog[key];
        if (!feature) return null;
        const Icon = feature.icon;

        return (
          <li key={key} className="room-features__item">
            <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
            <span>{feature.label}</span>
          </li>
        );
      })}
    </ul>
  );
}