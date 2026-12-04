import { useId } from 'react';
import { cx } from '../../utils/cx';
import './FormField.css';

/**
 * One labelled form control with hint and error text.
 * type: text | email | tel | date | select | textarea
 * onChange receives (name, value).
 */
export default function FormField({
  id,
  name,
  label,
  type = 'text',
  value,
  onChange,
  onBlur,
  error,
  hint,
  required = false,
  options = [],
  rows = 5,
  maxLength,
  className,
  ...rest
}) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  const controlProps = {
    id: fieldId,
    name,
    value,
    onChange: (event) => onChange(name, event.target.value),
    onBlur,
    className: 'field__control',
    'aria-invalid': error ? 'true' : undefined,
    'aria-required': required ? 'true' : undefined,
    'aria-describedby': describedBy,
    ...rest,
  };

  let control;
  if (type === 'select') {
    control = (
      <select {...controlProps}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    );
  } else if (type === 'textarea') {
    control = <textarea {...controlProps} rows={rows} maxLength={maxLength} />;
  } else {
    control = <input {...controlProps} type={type} maxLength={maxLength} />;
  }

  return (
    <div className={cx('field', error && 'field--invalid', className)}>
      <label className="field__label" htmlFor={fieldId}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {control}
      {hint && (
        <p id={hintId} className="field__hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="field__error">
          {error}
        </p>
      )}
    </div>
  );
}