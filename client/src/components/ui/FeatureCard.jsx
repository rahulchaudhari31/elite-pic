import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';

function normalize(item, fallbackIcon) {
  if (typeof item === 'string') return { text: item, icon: fallbackIcon, list: [] };
  if (!item || typeof item !== 'object') return { text: '', icon: fallbackIcon, list: [] };
  return {
    ...item,
    icon: item.icon || fallbackIcon,
    text: item.text || item.description || '',
    list: Array.isArray(item.list) ? item.list.map((e) => (typeof e === 'string' ? e : e?.text || e?.title || '')) : [],
  };
}

export default function FeatureCard({ items, columns = 3, icon = 'sparkles', title, text, list, actionLabel, className = '' }) {
  const listItems = Array.isArray(items) && items.length > 0 ? items.map((it) => normalize(it, icon)) : title || text ? [normalize({ icon, title, text, list }, icon)] : [];
  if (listItems.length === 0) return null;
  const cols = Math.min(4, Math.max(1, Number(columns) || 3));

  return (
    <div className={`ui-card-grid ${className}`.trim()} style={{ '--ui-columns': cols }}>
      {listItems.map((item, index) => {
        const Wrapper = item.to ? Link : item.href ? 'a' : 'article';
        const linkProps = item.to ? { to: item.to } : item.href ? { href: item.href } : {};
        const hasLink = Boolean(item.to || item.href);
        return (
          <Wrapper {...linkProps} className={`ui-feature-card${hasLink ? ' ui-feature-card--link' : ''}`.trim()} key={item.id || item.title || index}>
            <span className="ui-feature-card__icon" aria-hidden="true"><Icon name={item.icon} size={20} /></span>
            {item.title && <h3 className="ui-feature-card__title">{item.title}</h3>}
            {item.text && <p className="ui-feature-card__text">{item.text}</p>}
            {item.list.length > 0 && (
              <ul className="ui-feature-card__list">
                {item.list.map((entry, i) => (
                  <li key={`${i}-${entry.slice(0, 16)}`}><span className="ui-feature-card__bullet" aria-hidden="true"><Icon name="check" size={11} /></span><span>{entry}</span></li>
                ))}
              </ul>
            )}
            {hasLink && actionLabel && <span className="ui-feature-card__action">{actionLabel}<Icon name="arrow-right" size={15} /></span>}
          </Wrapper>
        );
      })}
    </div>
  );
}
