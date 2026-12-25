import Icon from './Icon.jsx';

function itemText(item) {
  return typeof item === 'string' ? item : item?.text;
}

export default function CheckCard({
  items,
  columns = 2,
  icon = 'check',
  title,
  text,
  className = '',
}) {
  const list =
    Array.isArray(items) && items.length > 0
      ? items
      : title || text
        ? [{ title, text }]
        : [];

  if (list.length === 0) return null;

  const cols = Math.min(4, Math.max(1, Number(columns) || 2));

  return (
    <div
      className={`ui-card-grid ui-check-grid ${className}`.trim()}
      style={{ '--ui-columns': cols }}
    >
      {list.map((item, index) => {
        const itemTitle = typeof item === 'string' ? '' : item?.title;
        const itemBody = itemText(item);
        const itemIcon = (typeof item === 'object' && item?.icon) || icon;

        return (
          <div className="ui-check-card" key={itemTitle || itemBody || index}>
            <span className="ui-check-card__icon" aria-hidden="true">
              <Icon name={itemIcon} size={15} />
            </span>
            <div className="ui-check-card__body">
              {itemTitle && <h3 className="ui-check-card__title">{itemTitle}</h3>}
              {itemBody && (
                <p className={itemTitle ? 'ui-check-card__text' : 'ui-check-card__label'}>
                  {itemBody}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
