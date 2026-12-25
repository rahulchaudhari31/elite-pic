import Icon from './Icon.jsx';

export default function InfoCard({ icon, title, text, children }) {
  return (
    <div className="info-card">
      {icon && (
        <span className="icon-badge icon-badge--sm" aria-hidden="true">
          <Icon name={icon} size={18} />
        </span>
      )}
      <div>
        {title && <h3 className="info-card__title">{title}</h3>}
        {text && <p className="info-card__text">{text}</p>}
        {children}
      </div>
    </div>
  );
}
