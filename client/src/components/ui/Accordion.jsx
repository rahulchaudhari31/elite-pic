import { useId, useState } from 'react';
import Icon from './Icon.jsx';

export default function Accordion({ items = [], defaultOpen = 0, light = false }) {
  const [openIndex, setOpenIndex] = useState(defaultOpen);
  const baseId = useId().replace(/:/g, '');

  return (
    <div className={`ui-accordion${light ? ' ui-accordion--light' : ''}`.trim()}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const buttonId = `${baseId}-button-${index}`;
        const panelId = `${baseId}-panel-${index}`;

        return (
          <div
            key={item.id || item.question || index}
            className={`ui-accordion__item${isOpen ? ' is-open' : ''}`}
          >
            <button
              type="button"
              id={buttonId}
              className="ui-accordion__button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
            >
              <span>{item.question}</span>
              <span className="ui-accordion__chevron" aria-hidden="true">
                <Icon name="chevron-down" size={18} />
              </span>
            </button>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className="ui-accordion__panel"
            >
              <div className="ui-accordion__inner">{item.answer}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
