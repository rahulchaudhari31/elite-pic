import Icon from './Icon.jsx';

export default function PlainChecklist({ items = [], steps, icon = 'check-circle', bordered = true, columns = 1, className = '' }) {
  const list = Array.isArray(steps) && steps.length > 0 ? steps : Array.isArray(items) ? items : [];
  if (list.length === 0) return null;

  return (
    <div className={`ui-plain-checklist${bordered ? ' ui-plain-checklist--card' : ''} ${className}`.trim()} style={{ '--ui-columns': Math.min(4, Math.max(1, Number(columns) || 1)) }}>
      <ul className="ui-plain-checklist__list">
        {list.map((item, index) => {
          const obj = typeof item === 'string' ? { text: item } : item || {};
          return (
            <li className="ui-plain-checklist__item" key={`${obj.title || obj.text || index}`}>
              <span className="ui-plain-checklist__icon" aria-hidden="true">
                <Icon name={obj.icon || icon} size={16} />
              </span>
              <span className="ui-plain-checklist__body">
                {obj.title && <strong className="ui-plain-checklist__title">{obj.title}</strong>}
                {obj.text && <span className="ui-plain-checklist__text">{obj.text}</span>}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
