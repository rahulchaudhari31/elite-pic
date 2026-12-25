import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';

export default function FeatureCard({
  items,
  columns = 3,
  icon = 'sparkles',
  title,
  text,
  list,
  actionLabel,
  className = '',
}) {
  const listItems =
    Array.isArray(items) && items.length > 0
      ? items
      : title || text
        ? [{ icon, title, text, list }]
        : [];

  if (listItems.length === 0) return null;

  const cols = Math.min(4, Math.max(1, Number(columns) || 3));

  return (
    <div
      className={`ui-card-grid ui-feature-grid ${className}`.trim()}
      style={{ '--ui-columns': cols }}
    >
      {listItems.map((item, index) => {
        const Wrapper = item.to ? Link : item.href ? 'a' : 'article';
        const linkProps = item.to
          ? { to: item.to }
          : item.href
            ? { href: item.href, target: item.target, rel: item.rel }
            : {};
        const itemList = Array.isArray(item.list) ? item.list : [];
        const hasLink = Boolean(item.to || item.href);

        return (
          <Wrapper
            {...linkProps}
            className={`ui-feature-card${hasLink ? ' ui-feature-card--link' : ''}`.trim()}
            key={item.id || item.title || index}
          >
            <span className="ui-feature-card__icon" aria-hidden="true">
              <Icon name={item.icon || icon} size={24} />
            </span>
            {item.title && <h3 className="ui-feature-card__title">{item.title}</h3>}
            {(item.text || item.description) && (
              <p className="ui-feature-card__text">{item.text || item.description}</p>
            )}
            {itemList.length > 0 && (
              <ul className="ui-feature-card__list">
                {itemList.map((entry, entryIndex) => (
                  <li key={`${String(entry).slice(0, 24)}-${entryIndex}`}>
                    <span className="ui-feature-card__bullet" aria-hidden="true">
                      <Icon name="check" size={12} />
                    </span>
                    <span>{entry}</span>
                  </li>
                ))}
              </ul>
            )}
            {hasLink && actionLabel && (
              <span className="ui-feature-card__action">
                {actionLabel}
                <Icon name="arrow-right" size={15} />
              </span>
            )}
          </Wrapper>
        );
      })}
    </div>
  );
}
