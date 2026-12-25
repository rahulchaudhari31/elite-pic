import Button from './Button.jsx';

export default function CTABanner({
  eyebrow,
  title,
  text,
  button,
  primary,
  secondary,
  center = false,
}) {
  const action = button || primary;

  return (
    <div className="container">
      <div className={`ui-cta${center ? ' ui-cta--center' : ''}`.trim()}>
        <div className="ui-cta__inner">
          <div className="ui-cta__copy">
            {eyebrow && (
              <span className="ui-eyebrow ui-eyebrow--light">{eyebrow}</span>
            )}
            {title && <h2 className="ui-cta__title">{title}</h2>}
            {text && <p className="ui-cta__text">{text}</p>}
          </div>

          {(action || secondary) && (
            <div className="ui-cta__actions">
              {action && (
                <Button
                  to={action.to}
                  href={action.href}
                  variant={action.variant || 'light'}
                  arrow
                >
                  {action.label}
                </Button>
              )}
              {secondary && (
                <Button
                  to={secondary.to}
                  href={secondary.href}
                  variant={secondary.variant || 'outline-light'}
                >
                  {secondary.label}
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
