import Icon from './Icon.jsx';

function normalize(item) {
  if (typeof item === 'string') return { text: item };
  if (!item || typeof item !== 'object') return { text: '' };
  return { title: item.title, text: item.text || item.description || '', icon: item.icon };
}

export default function CheckCard({ items, columns = 2, icon = 'check-circle', title, text, ignoreItemIcon = false, className = '' }) {
  const list = Array.isArray(items) && items.length > 0 ? items.map(normalize) : title || text ? [normalize({ title, text })] : [];
  if (list.length === 0) return null;
  const cols = Math.min(4, Math.max(1, Number(columns) || 2));
  return (
    <div className={`ui-card-grid ${className}`.trim()} style={{ '--ui-columns': cols }}>
      {list.map((item, index) => (
        <div className="ui-check-card" key={`${item.title || item.text}-${index}`}>
          <span className="ui-check-card__icon" aria-hidden="true">
            <Icon name={ignoreItemIcon ? icon : (item.icon || icon)} size={16} />
          </span>
          <div className="ui-check-card__body">
            {item.title && <h3 className="ui-check-card__title">{item.title}</h3>}
            {item.text && <p className={item.title ? 'ui-check-card__text' : 'ui-check-card__label'}>{item.text}</p>}
          </div>
        </div>
      ))}
    </div>
  );
}
