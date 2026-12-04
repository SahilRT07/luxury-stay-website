import { cx } from '../../utils/cx';

/**
 * Standard page section with consistent vertical spacing and a centred container.
 * tone: ivory | beige | white | dark
 */
export default function Section({
  as: Tag = 'section',
  tone = 'ivory',
  narrow = false,
  className,
  children,
  ...rest
}) {
  return (
    <Tag className={cx('section', `section--${tone}`, className)} {...rest}>
      <div className={cx('container', narrow && 'container--narrow')}>{children}</div>
    </Tag>
  );
}