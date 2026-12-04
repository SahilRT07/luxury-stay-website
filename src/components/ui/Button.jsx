import { Link } from 'react-router-dom';
import { cx } from '../../utils/cx';

/**
 * Renders a router <Link> when `to` is given, an <a> when `href` is given,
 * and a <button> otherwise.
 * variant: primary | dark | outline | outline-light | link
 * size: sm | md | lg
 */
export default function Button({
  to,
  href,
  external = false,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'end',
  fullWidth = false,
  type = 'button',
  className,
  children,
  ...rest
}) {
  const classes = cx(
    'btn',
    `btn--${variant}`,
    `btn--${size}`,
    fullWidth && 'btn--full',
    className
  );

  const content = (
    <>
      {Icon && iconPosition === 'start' && (
        <Icon size={16} className="btn__icon btn__icon--start" aria-hidden="true" />
      )}
      <span>{children}</span>
      {Icon && iconPosition === 'end' && (
        <Icon size={16} className="btn__icon btn__icon--end" aria-hidden="true" />
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  if (href) {
    const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
    return (
      <a href={href} className={classes} {...externalProps} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...rest}>
      {content}
    </button>
  );
}