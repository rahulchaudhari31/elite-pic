import Button from './Button.jsx';
import Icon from './Icon.jsx';

function norm(item) {
  if (typeof item === 'string') return { text: item };
  if (!item || typeof item !== 'object') return { text: '' };
  return { title: item.title, text: item.text || item.description || '' };
}

export default function InfoBox({ icon, variant = 'default', eyebrow, title, text, paragraphs = [], items = [], listTitle, callout, button, bullet = 'check', className = '' }) {
  const isTint = variant === 'info' || variant === 'tinted';
  const isCard = variant === 'card';
  const iconName = icon || (isTint || isCard ? 'info' : 'book-open');
  const rows = (items || []).map(norm).filter((i) => i.text || i.title);
  return (
    <div className={`ui-infobox ${isTint ? 'ui-infobox--tinted' : isCard ? 'ui-infobox--card' : 'ui-infobox--panel'} ${className}`.trim()}>
      <div className="ui-infobox__head">
        <span className={`ui-infobox__icon${isTint || isCard ? ' ui-infobox__icon--round' : ''}`} aria-hidden="true">
          <Icon name={iconName} size={20} />
        </span>
        <div className="ui-infobox__headcopy">
          {eyebrow && <span className="ui-infobox__eyebrow">{eyebrow}</span>}
          {title && <h3 className="ui-infobox__title">{title}</h3>}
          {text && <p className="ui-infobox__text">{text}</p>}
          {paragraphs.map((p, i) => <p key={`${i}-${p.slice(0, 20)}`} className="ui-infobox__text">{p}</p>)}
          {rows.length > 0 && (
            <div className="ui-infobox__list-wrap">
              {listTitle && <h4 className="ui-infobox__list-title">{listTitle}</h4>}
              <ul className="ui-infobox__list">
                {rows.map((item, index) => (
                  <li key={index} className="ui-infobox__item">
                    <span className={`ui-infobox__bullet${bullet === 'dot' ? ' ui-infobox__bullet--dot' : ''}`} aria-hidden="true">{bullet === 'dot' ? null : <Icon name="check" size={11} />}</span>
                    <span>{item.title && item.text && item.text !== item.title ? <><strong>{item.title}</strong> {item.text}</> : (item.text || item.title)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {callout && <div className="ui-infobox__callout"><Icon name="info" size={18} /><span>{callout}</span></div>}
          {button && <div className="ui-infobox__actions"><Button to={button.to} href={button.href} variant={button.variant || 'primary'} arrow>{button.label}</Button></div>}
        </div>
      </div>
    </div>
  );
}

export function TintedPanel(props) { return <InfoBox {...props} variant="tinted" />; }
export function InfoPanel(props) { return <InfoBox {...props} variant="default" />; }
