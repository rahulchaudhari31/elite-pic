import Button from './Button.jsx';
import Icon from './Icon.jsx';

export default function HelpSection({ eyebrow, title, text, panelTitle, items = [], actions = [], button }) {
  const buttons = button ? [button] : actions;
  return (
    <section className="ui-help">
      <div className="container ui-help__inner">
        <div className="ui-help__content">
          {eyebrow && <span className="ui-eyebrow ui-eyebrow--light">{eyebrow}</span>}
          {title && <h2 className="ui-help__title">{title}</h2>}
          {text && <p className="ui-help__text">{text}</p>}
          {panelTitle && <p className="ui-help__panel-title">{panelTitle}</p>}
          {items.length > 0 && (
            <ul className="ui-help__list">
              {items.map((item, index) => {
                const isObject = typeof item === 'object' && item !== null;
                const itemTitle = isObject ? item.title : item;
                const itemText = isObject ? item.text : '';
                return (
                  <li className="ui-help__item" key={`${itemTitle}-${index}`}>
                    <span className="ui-help__check" aria-hidden="true"><Icon name="check-circle" size={18} /></span>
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
              {buttons.map((action) => (
                <Button key={action.label} to={action.to} href={action.href} variant={action.variant || 'light'} arrow={action.arrow === true}>
                  {action.label}
                </Button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
