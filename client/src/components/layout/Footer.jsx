import { Link } from 'react-router-dom';
import Icon from '../ui/Icon.jsx';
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
              <img src="/images/logo.png" alt="Elite PIC" />
            </Link>
            <p className="site-footer__about">
              Elite Personnel &amp; Immigration Consultancy - Elite PIC is an immigration consultancy
              based in Birmingham, UK. Elite PIC is regulated by the Immigration Advice Authority
              (IAA No. F201700001).
            </p>
          </div>

          <div className="site-footer__contact">
            <h3 className="site-footer__heading">Contact</h3>
            <ul className="site-footer__contact-list">
              <li>
                <Icon name="map-pin" size={20} />
                <span>Unit 1, 1204B Stratford Road Birmingham B28 8HN</span>
              </li>
              <li>
                <Icon name="phone" size={20} />
                <a href="tel:+441217782400">Phone: (+44) 121 778 2400</a>
              </li>
              <li>
                <Icon name="mail" size={20} />
                <a href="mailto:immigration@elitepic.co.uk">
                  Email: immigration@elitepic.co.uk
                </a>
              </li>
              <li>
                <Icon name="clock" size={20} />
                <span>Mon-Fri: 9:00AM - 6:00PM</span>
              </li>
            </ul>
          </div>

          <div className="site-footer__links">
            <h3 className="site-footer__heading">Useful Link</h3>
            <ul>
              {usefulLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__links">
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

        <div className="site-footer__bottom">
          <p>Copyright © {new Date().getFullYear()} by elite PiC Ltd | All rights reserved</p>
          <div className="site-footer__badges">
            <img src="/images/rec.png" alt="REC" width="140" height="70" />
            <img src="/images/iaa.png" alt="Immigration Advice Authority" width="140" height="70" />
          </div>
        </div>
      </div>
    </footer>
  );
}
