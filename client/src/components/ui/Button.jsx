import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import { useConsultation } from '../../context/ConsultationContext.jsx';

const CONSULTATION_LABELS =
  /(book|consult|speak|talk|enquire|enquiry|contact|ask us|free eligibility|eligibility check|get started|start your|find out|advice)/i;

function nodeText(node) {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(nodeText).join(' ');
  if (node && typeof node === 'object' && node.props) return nodeText(node.props.children);
  return '';
}

export default function Button({
  to,
  href,
  children,
  variant = 'primary',
  size,
  arrow = false,
  block = false,
  className = '',
  type = 'button',
  consultation,
  service,
  onClick,
  ...rest
}) {
  const consultationApi = useConsultation();

  const classes = [
    'btn',
    `btn--${variant}`,
    size ? `btn--${size}` : '',
    block ? 'btn--block' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      {children}
      {arrow && (
        <span className="btn__arrow" aria-hidden="true">
          <Icon name="arrow-right" size={16} />
        </span>
      )}
    </>
  );

  const label = nodeText(children);
  const opensConsultation =
    Boolean(consultationApi) &&
    to === '/contact' &&
    (consultation === true ||
      (consultation !== false && CONSULTATION_LABELS.test(label)));

  const handleConsultation = (event) => {
    if (onClick) onClick(event);
    if (event.defaultPrevented) return;
    event.preventDefault();
    consultationApi.openConsultation({ service });
  };

  if (opensConsultation) {
    return (
      <button type="button" className={classes} onClick={handleConsultation} {...rest}>
        {content}
      </button>
    );
  }

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick} {...rest}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} {...rest}>
      {content}
    </button>
  );
}
