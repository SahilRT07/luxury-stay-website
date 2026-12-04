import { useId } from 'react';
import { Minus, Plus } from 'lucide-react';
import './NumberStepper.css';

/** Accessible +/- control, reused for guest counts here and in the booking form later. */
export default function NumberStepper({ label, value, min = 0, max = 10, onChange }) {
  const labelId = useId();
  const lowerLabel = label.toLowerCase();

  return (
    <div className="stepper" role="group" aria-labelledby={labelId}>
      <span id={labelId} className="stepper__label">
        {label}
      </span>
      <div className="stepper__control">
        <button
          type="button"
          className="stepper__btn"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          aria-label={`Decrease ${lowerLabel}`}
        >
          <Minus size={16} aria-hidden="true" />
        </button>
        <output className="stepper__value" aria-live="polite">
          {value}
        </output>
        <button
          type="button"
          className="stepper__btn"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          aria-label={`Increase ${lowerLabel}`}
        >
          <Plus size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}