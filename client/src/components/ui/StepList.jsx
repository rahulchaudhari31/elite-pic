import SectionHeading from './SectionHeading.jsx';

export default function StepList({
  eyebrow,
  title,
  subtitle,
  text,
  steps,
  items,
  className = '',
}) {
  const list = Array.isArray(steps) && steps.length > 0 ? steps : items || [];

  if (list.length === 0) return null;

  const headingCopy = subtitle ?? text;

  return (
    <div className={`ui-steps ${className}`.trim()}>
      {(eyebrow || title || headingCopy) && (
        <SectionHeading eyebrow={eyebrow} title={title} subtitle={headingCopy} />
      )}

      <div className="ui-steps__card">
        <ol className="ui-steps__list">
          {list.map((step, index) => (
            <li className="ui-step" key={step.id || step.title || index}>
              <span className="ui-step__num" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="ui-step__body">
                {step.title && <h3 className="ui-step__title">{step.title}</h3>}
                {(step.text || step.subtitle) && (
                  <p className="ui-step__text">{step.text || step.subtitle}</p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
