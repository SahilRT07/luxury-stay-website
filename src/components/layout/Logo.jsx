import { Link } from 'react-router-dom';
import { ROUTES } from '../../data/navigation';
import { siteConfig } from '../../data/siteConfig';
import './Logo.css';

export default function Logo({ onClick }) {
  return (
    <Link to={ROUTES.home} className="logo" onClick={onClick}>
      <span className="logo__mark" aria-hidden="true">
        LS
      </span>
      <span className="logo__text">
        <span className="logo__name">{siteConfig.name}</span>
        <span className="logo__sub">Hotel · Lodge · Resort</span>
      </span>
    </Link>
  );
}