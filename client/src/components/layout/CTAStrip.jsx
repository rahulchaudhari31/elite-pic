import { Link } from 'react-router-dom';
import Icon from '../ui/Icon.jsx';
import worldMap from '../../assets/world-map.svg';

export default function CTAStrip() {
  return (
    <section className="support-strip" aria-label="Support and consultation">
      <img className="support-strip__map" src={worldMap} alt="" aria-hidden="true" />
      <div className="container support-strip__inner">
        <a className="support-strip__item" href="tel:+441217782400">
          <span className="support-strip__icon" aria-hidden="true">
            <Icon name="phone" size={34} />
          </span>
          <span className="support-strip__label">
            Need Any Support For
            <br />
            Tour And Visa?
          </span>
        </a>

        <Link className="support-strip__item" to="/contact">
          <span className="support-strip__icon" aria-hidden="true">
            <Icon name="check-circle" size={34} />
          </span>
          <span className="support-strip__label">
            Are You Ready To Start
            <br />
            Your UK Journey?
          </span>
        </Link>
      </div>
    </section>
  );
}
