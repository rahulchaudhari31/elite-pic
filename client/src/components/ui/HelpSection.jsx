import Button from './Button.jsx';
import Icon from './Icon.jsx';
import SectionHeading from './SectionHeading.jsx';

export default function HelpSection({
  eyebrow,
  title,
  text,
  panelTitle,
  items = [],
  actions = [],
  button,
}) {
  const buttons = button ? [button] : actions;

  return (
    <section className="ui-help">
      <span className="ui-help__glow" aria-hidden="true" />
      <div className="container ui-help__inner">
        <SectionHeading eyebrow={eyebrow} title={title} subtitle={text} light />

        {panelTitle && <p className="ui-help__panel-title">{panelTitle}</p>}

        {items.length > 0 && (
          <ul className="ui-help__list">
            {items.map((item, index) => {
              const isObject = typeof item === 'object' && item !== null;
              const itemTitle = isObject ? item.title : item;
              const itemText = isObject ? item.text : '';

              return (
                <li className="ui-help__item" key={itemTitle || index}>
                  <span className="ui-help__check" aria-hidden="true">
                    <Icon name="check" size={13} />
                  </span>
                  <span className="ui-help__item-copy">
                    {itemTitle && <strong>{itemTitle}</strong>}
                    {itemText && <span>{itemText}</span>}
                  </span>
                </li>
              );
            })}
          </ul>
        )}

        {buttons.length > 0 && (
          <div className="ui-help__actions">
            {buttons.map((action, index) => (
              <Button
                key={action.label}
                to={action.to}
                href={action.href}
                variant={action.variant || (index === 0 ? 'light' : 'outline-light')}
                arrow={action.arrow !== false}
              >
                {action.label}
              </Button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
