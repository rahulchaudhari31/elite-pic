import Icon from './Icon.jsx';

export default function StackCard({ items, columns = 2, icon = 'check-circle', listBullet = 'check', className = '' }) {
  const list = Array.isArray(items) && items.length > 0 ? items : [];
  if (list.length === 0) return null;
  const cols = Math.min(4, Math.max(1, Number(columns) || 2));

  return (
    <div className={`ui-card-grid ui-stack-grid ${className}`.trim()} style={{ '--ui-columns': cols }}>
      {list.map((item, index) => {
        const obj = typeof item === 'string' ? { text: item } : item || {};
        const bullets = Array.isArray(obj.list) ? obj.list : [];
        return (
          <article className="ui-stack-card" key={`${obj.title || obj.text || index}`}>
            <span className="ui-stack-card__icon" aria-hidden="true">
              <Icon name={obj.icon || icon} size={20} />
            </span>
            {obj.title && <h3 className="ui-stack-card__title">{obj.title}</h3>}
            {obj.text && <p className="ui-stack-card__text">{obj.text}</p>}
            {bullets.length > 0 && (
              <ul className={`ui-stack-card__list${listBullet === 'dot' ? ' ui-stack-card__list--dot' : ''}`}>
                {bullets.map((entry, i) => <li key={i}>{entry}</li>)}
              </ul>
            )}
          </article>
        );
      })}
    </div>
  );
}
