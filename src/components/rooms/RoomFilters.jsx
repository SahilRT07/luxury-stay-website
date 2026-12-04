import { useId } from 'react';
import { cx } from '../../utils/cx';
import './RoomFilters.css';

export default function RoomFilters({
  categories,
  category,
  onCategoryChange,
  sortOptions,
  sortValue,
  onSortChange,
  count,
}) {
  const sortId = useId();
  const tabs = [{ value: 'all', label: 'All' }, ...categories.map((c) => ({ value: c, label: c }))];

  return (
    <div className="room-filters">
      <div className="room-filters__tabs" role="group" aria-label="Filter rooms by type">
        {tabs.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            className={cx('room-filters__tab', category === value && 'is-active')}
            aria-pressed={category === value}
            onClick={() => onCategoryChange(value)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="room-filters__controls">
        <p className="room-filters__count" aria-live="polite">
          {count} {count === 1 ? 'room' : 'rooms'}
        </p>
        <div className="room-filters__sort">
          <label htmlFor={sortId}>Sort by</label>
          <select
            id={sortId}
            className="room-filters__select"
            value={sortValue}
            onChange={(event) => onSortChange(event.target.value)}
          >
            {sortOptions.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}