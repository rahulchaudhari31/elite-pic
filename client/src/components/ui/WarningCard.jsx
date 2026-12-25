import Icon from './Icon.jsx';

export default function WarningCard({ items, columns = 3, className = '' }) {
  const list = Array.isArray(items) ? items.filter(Boolean) : [];

  if (list.length === 0) return null;

  const cols = Math.min(4, Math.max(1, Number(columns) || 3));

  return (
    <div
      className={`ui-card-grid ui-warning-grid ${className}`.trim()}
      style={{ '--ui-columns': cols }}
    >
      {list.map((item, index) => (
        <article className="ui-feature-card ui-warning-card" key={item.id || item.title || index}>
          <span className="ui-feature-card__icon ui-warning-card__icon" aria-hidden="true">
            <Icon name={item.icon || 'alert'} size={24} />
          </span>
          {item.title && <h3 className="ui-feature-card__title">{item.title}</h3>}
          {(item.text || item.description) && (
            <p className="ui-feature-card__text">{item.text || item.description}</p>
          )}
        </article>
      ))}
    </div>
  );
}
