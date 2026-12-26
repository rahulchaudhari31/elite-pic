import home from '../../../data/home.js';
import Icon from '../../../components/ui/Icon.jsx';

export default function TrustStripSection() {
  const { trust } = home;
  return (
    <div className="trust-strip">
      <div className="container trust-strip__inner">
        <span className="trust-strip__label">{trust.label}</span>
        <div className="trust-strip__items">
          {trust.items.map((item) => (
            <span key={item.text} className="trust-item">
              <Icon name={item.icon} size={18} />
              {item.text}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

