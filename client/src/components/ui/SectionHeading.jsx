export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  text,
  align = 'center',
  light = false,
  as: Tag = 'h2',
  className = '',
}) {
  const body = subtitle ?? text;
  const alignment = align === 'left' ? 'left' : 'center';

  return (
    <div
      className={`ui-heading ui-heading--${alignment}${
        light ? ' ui-heading--light' : ''
      } ${className}`.trim()}
    >
      {eyebrow && (
        <span className={`ui-eyebrow${light ? ' ui-eyebrow--light' : ''}`.trim()}>
          {eyebrow}
        </span>
      )}
      {title && <Tag className="ui-heading__title">{title}</Tag>}
      {body && <p className="ui-heading__subtitle">{body}</p>}
    </div>
  );
}
