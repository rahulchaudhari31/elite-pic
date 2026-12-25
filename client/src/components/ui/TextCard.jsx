export default function TextCard({ items = [], columns = 2, className = '' }) {
  const list = Array.isArray(items) && items.length > 0 ? items : [];
  if (list.length === 0) return null;
  const cols = Math.min(4, Math.max(1, Number(columns) || 2));

  return (
    <div className={`ui-card-grid ui-text-grid ${className}`.trim()} style={{ '--ui-columns': cols }}>
      {list.map((item, index) => {
        const obj = typeof item === 'string' ? { text: item } : item || {};
        return (
          <article className="ui-text-card" key={`${obj.title || obj.text || index}`}>
            {obj.title && <h3 className="ui-text-card__title">{obj.title}</h3>}
            {obj.text && <p className="ui-text-card__text">{obj.text}</p>}
          </article>
        );
      })}
    </div>
  );
}
