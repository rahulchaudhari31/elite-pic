import { Link } from 'react-router-dom';
import Icon from '../ui/Icon.jsx';
import globeLogo from '../../assets/globe-logo.svg';
import worldMap from '../../assets/world-map.svg';

const usefulLinks = [
  { label: 'About Elite Pic', to: '/about' },
  { label: 'Personal Immigration', to: '/immigration/british-citizenship' },
  { label: 'Business Immigration', to: '/sponsor-licence/compliance-and-consultancy' },
  { label: 'Sponsor License', to: '/sponsor-licence/certificate-of-sponsorship' },
];

const legalLinks = [
  { label: 'Privacy Policy', to: '/faq' },
  { label: 'Terms & Conditions', to: '/faq' },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <img className="site-footer__map" src={worldMap} alt="" aria-hidden="true" />

      <div className="container site-footer__inner">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Link to="/" className="site-footer__logo" aria-label="Elite PIC home">
              <img src={globeLogo} alt="" width="50" height="50" />
              <span className="site-footer__logo-text">
                <em>elite</em> PIC
              </span>
            </Link>
            <p className="site-footer__about">
              Elite Personnel &amp; Immigration Consultancy - Elite PIC is an immigration
              consultancy based in Birmingham, UK. Elite PIC is regulated by the Immigration Advice
              Authority (IAA No. F201700001).
            </p>
          </div>

          <div className="site-footer__contact">
            <h3 className="site-footer__heading">Contact</h3>
            <ul className="site-footer__contact-list">
              <li>
                <Icon name="map-pin" size={18} />
                <span>Unit 1, 1204B Stratford Road Birmingham B28 8HN</span>
              </li>
              <li>
                <Icon name="phone" size={18} />
                <a href="tel:+441217782400">Phone: (+44) 121 778 2400</a>
              </li>
              <li>
                <Icon name="mail" size={18} />
                <a href="mailto:immigration@elitepic.co.uk">
                  Email: immigration@elitepic.co.uk
                </a>
              </li>
              <li>
                <Icon name="clock" size={18} />
                <span>Mon-Fri: 9:00AM - 6:00PM</span>
              </li>
            </ul>
          </div>

          <div className="site-footer__links">
            <div>
              <h3 className="site-footer__heading">Useful Link</h3>
              <ul>
                {usefulLinks.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="site-footer__heading">Privacy &amp; Terms</h3>
              <ul>
                {legalLinks.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>Copyright © 2026 by elite PIC Ltd | All rights reserved</p>
          <div className="site-footer__badges">
            <span className="reg-badge reg-badge--rec" aria-label="REC">
              REC
            </span>
            <span className="reg-badge reg-badge--iaa">
              <Icon name="shield-check" size={16} />
              Immigration Advice Authority
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
