import Icon from './Icon.jsx';

export default function SalaryCard({
  items,
  columns = 3,
  icon = 'salary',
  title,
  value,
  note,
  className = '',
}) {
  const list =
    Array.isArray(items) && items.length > 0
      ? items
      : title || value
        ? [{ icon, title, value, note }]
        : [];

  if (list.length === 0) return null;

  const cols = Math.min(4, Math.max(1, Number(columns) || 3));

  return (
    <div
      className={`ui-card-grid ui-metric-grid ${className}`.trim()}
      style={{ '--ui-columns': cols }}
    >
      {list.map((item, index) => (
        <article className="ui-metric-card" key={item.id || item.title || index}>
          <span className="ui-metric-card__icon" aria-hidden="true">
            <Icon name={item.icon || icon} size={20} />
          </span>
          {item.title && <span className="ui-metric-card__title">{item.title}</span>}
          {item.value && <span className="ui-metric-card__value">{item.value}</span>}
          {item.note && <span className="ui-metric-card__note">{item.note}</span>}
        </article>
      ))}
    </div>
  );
}
