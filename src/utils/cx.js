// Joins class names, skipping falsy values: cx('btn', isActive && 'btn--active')
export function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}
