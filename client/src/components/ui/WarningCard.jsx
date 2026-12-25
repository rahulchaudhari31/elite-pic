import Icon from './Icon.jsx';

export default function WarningCard({ items, columns = 3, className = '' }) {
  const list = Array.isArray(items) ? items.filter(Boolean) : [];
  if (list.length === 0) return null;
  const cols = Math.min(4, Math.max(1, Number(columns) || 3));
  return (
    <div className={`ui-card-grid ${className}`.trim()} style={{ '--ui-columns': cols }}>
      {list.map((item, index) => {
        const obj = typeof item === 'string' ? { text: item } : item;
        return (
          <article className="ui-feature-card ui-warning-card" key={obj.id || obj.title || index}>
            <span className="ui-feature-card__icon ui-warning-card__icon" aria-hidden="true">
              <Icon name={obj.icon || 'alert'} size={20} />
            </span>
            {obj.title && <h3 className="ui-feature-card__title">{obj.title}</h3>}
            {(obj.text || obj.description) && <p className="ui-feature-card__text">{obj.text || obj.description}</p>}
          </article>
        );
      })}
    </div>
  );
}
