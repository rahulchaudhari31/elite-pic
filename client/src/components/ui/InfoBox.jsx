import Button from './Button.jsx';
import Icon from './Icon.jsx';

function listLabel(item) {
  if (typeof item === 'string') return item;
  return item?.title || item?.text || '';
}

export default function InfoBox({
  icon,
  variant = 'default',
  eyebrow,
  title,
  text,
  paragraphs = [],
  items = [],
  listTitle,
  callout,
  button,
  className = '',
}) {
  const isInfo = variant === 'info';
  const iconName = icon || (isInfo ? 'info' : 'book');

  return (
    <div className={`ui-infobox${isInfo ? ' ui-infobox--info' : ''} ${className}`.trim()}>
      {(eyebrow || title || icon) && (
        <div className="ui-infobox__head">
          <span className="ui-infobox__icon" aria-hidden="true">
            <Icon name={iconName} size={22} />
          </span>
          <div>
            {eyebrow && <span className="ui-infobox__eyebrow">{eyebrow}</span>}
            {title && <h3 className="ui-infobox__title">{title}</h3>}
          </div>
        </div>
      )}

      {text && <p className="ui-infobox__text">{text}</p>}

      {paragraphs.map((paragraph, index) => (
        <p key={`${paragraph.slice(0, 24)}-${index}`} className="ui-infobox__text">
          {paragraph}
        </p>
      ))}

      {items.length > 0 && (
        <div className="ui-infobox__list-wrap">
          {listTitle && <h4 className="ui-infobox__list-title">{listTitle}</h4>}
          <ul className="ui-infobox__list">
            {items.map((item, index) => {
              const itemTitle = typeof item === 'object' && item !== null ? item?.title : '';
              const itemBody = typeof item === 'string' ? item : item?.text || item?.title || '';

              return (
                <li key={`${listLabel(item)}-${index}`} className="ui-infobox__item">
                  <span className="ui-infobox__bullet" aria-hidden="true">
                    <Icon name="check" size={12} />
                  </span>
                  <span>
                    {itemTitle && itemBody && itemBody !== itemTitle ? (
                      <>
                        <strong className="ui-infobox__item-label">{itemTitle}</strong> {itemBody}
                      </>
                    ) : (
                      itemBody
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {callout && (
        <div className="ui-infobox__callout">
          <Icon name="info" size={18} />
          <span>{callout}</span>
        </div>
      )}

      {button && (
        <div className="ui-infobox__actions">
          <Button
            to={button.to}
            href={button.href}
            variant={button.variant || 'primary'}
            arrow
          >
            {button.label}
          </Button>
        </div>
      )}
    </div>
  );
}
