import { cx } from '../../utils/cx';
import './CategoryTabs.css';

/** Row of filter buttons. options: [{ value, label }] */
export default function CategoryTabs({ options, value, onChange, label }) {
  return (
    <div className="category-tabs" role="group" aria-label={label}>
      {options.map(({ value: optionValue, label: optionLabel }) => (
        <button
          key={optionValue}
          type="button"
          className={cx('category-tabs__tab', optionValue === value && 'is-active')}
          aria-pressed={optionValue === value}
          onClick={() => onChange(optionValue)}
        >
          {optionLabel}
        </button>
      ))}
    </div>
  );
}