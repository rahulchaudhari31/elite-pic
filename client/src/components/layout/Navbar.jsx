import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Icon from '../ui/Icon.jsx';
import globeLogo from '../../assets/globe-logo.svg';

const NAV_GROUPS = [
  {
    key: 'immigration',
    label: 'Immigration',
    base: '/immigration',
    items: [
      {
        label: 'British Citizenship',
        to: '/immigration/british-citizenship',
        icon: 'passport',
        desc: 'Naturalisation and registration',
      },
      {
        label: 'ILR',
        to: '/immigration/ilr',
        icon: 'badge-check',
        desc: 'Indefinite Leave to Remain',
      },
      {
        label: 'Innovator Founder',
        to: '/immigration/innovator-founder',
        icon: 'trending-up',
        desc: 'Build a business in the UK',
      },
      {
        label: 'Partner & Family',
        to: '/immigration/partner-family',
        icon: 'heart',
        desc: 'Join or remain with family',
      },
      {
        label: 'Visit Visa',
        to: '/immigration/visit-visa',
        icon: 'plane',
        desc: 'Short stays and visitor routes',
      },
    ],
  },
  {
    key: 'sponsor',
    label: 'Sponsor Licence',
    base: '/sponsor-licence',
    items: [
      {
        label: 'Certificate of Sponsorship',
        to: '/sponsor-licence/certificate-of-sponsorship',
        icon: 'document',
        desc: 'Assign and manage CoS',
      },
      {
        label: 'Compliance & Consultancy',
        to: '/sponsor-licence/compliance-and-consultancy',
        icon: 'shield-check',
        desc: 'Ongoing sponsor support',
      },
      {
        label: 'Sponsor Compliance Review',
        to: '/sponsor-licence/compliance-review',
        icon: 'search',
        desc: 'Prepare for a UKVI audit',
      },
      {
        label: 'Training',
        to: '/sponsor-licence/training',
        icon: 'graduation',
        desc: 'Train your HR team',
      },
    ],
  },
];

const SIMPLE_LINKS = [
  { label: 'Home', to: '/', end: true },
  { label: 'About Us', to: '/about' },
  { label: 'Blog', to: '/blog' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact', to: '/contact' },
];

const linkClass = ({ isActive }) => `site-nav__link${isActive ? ' is-active' : ''}`;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [openMobileGroup, setOpenMobileGroup] = useState(null);
  const location = useLocation();
  const headerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
    setOpenMobileGroup(null);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      if (openMenu) {
        setOpenMenu(null);
        return;
      }
      if (mobileOpen) setMobileOpen(false);
    };

    const onPointerDown = (event) => {
      if (!headerRef.current?.contains(event.target)) {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, [openMenu, mobileOpen]);

  const isGroupActive = (group) => location.pathname.startsWith(group.base);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header
      className={`site-header${scrolled ? ' site-header--scrolled' : ''}`}
      ref={headerRef}
    >
      <div className="container site-header__inner">
        <Link to="/" className="site-brand" aria-label="Elite PIC home" onClick={closeMobile}>
          <img src={globeLogo} alt="" className="site-brand__logo" width="48" height="48" />
          <span className="site-brand__text">
            <span className="site-brand__name">
              <em>elite</em> PIC
            </span>
            <span className="site-brand__tag">Personnel &amp; Immigration</span>
          </span>
        </Link>

        <nav className="site-nav" aria-label="Primary">
          <ul className="site-nav__list">
            <li>
              <NavLink to="/" end className={linkClass}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className={linkClass}>
                About Us
              </NavLink>
            </li>

            {NAV_GROUPS.map((group) => (
              <li
                key={group.key}
                className={`site-nav__item${openMenu === group.key ? ' is-open' : ''}`}
                onMouseEnter={() => setOpenMenu(group.key)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button
                  type="button"
                  className={`site-nav__link${isGroupActive(group) ? ' is-active' : ''}`}
                  aria-haspopup="true"
                  aria-expanded={openMenu === group.key}
                  onClick={() => setOpenMenu(openMenu === group.key ? null : group.key)}
                >
                  {group.label}
                  <Icon name="chevron-down" size={14} />
                </button>

                <div className="site-nav__panel">
                  {group.items.map((item) => (
                    <Link key={item.to} to={item.to} className="site-nav__panel-link">
                      <span className="site-nav__panel-icon" aria-hidden="true">
                        <Icon name={item.icon} size={18} />
                      </span>
                      <span className="site-nav__panel-copy">
                        <span className="site-nav__panel-title">{item.label}</span>
                        <span className="site-nav__panel-desc">{item.desc}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </li>
            ))}

            {SIMPLE_LINKS.filter((link) => link.label === 'Blog' || link.label === 'FAQ').map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} className={linkClass}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="site-nav-toggle"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileOpen((open) => !open)}
        >
          <Icon name={mobileOpen ? 'close' : 'menu'} size={24} />
        </button>
      </div>

      {mobileOpen && (
        <div className="mobile-nav" id="mobile-navigation">
          <div className="container mobile-nav__inner">
            <NavLink to="/" end className="mobile-nav__link" onClick={closeMobile}>
              Home
            </NavLink>
            <NavLink to="/about" className="mobile-nav__link" onClick={closeMobile}>
              About Us
            </NavLink>

            {NAV_GROUPS.map((group) => {
              const expanded = openMobileGroup === group.key;
              return (
                <div key={group.key} className="mobile-nav__group">
                  <button
                    type="button"
                    className={`mobile-nav__group-toggle${
                      isGroupActive(group) ? ' is-active' : ''
                    }`}
                    aria-expanded={expanded}
                    aria-controls={`mobile-${group.key}`}
                    onClick={() =>
                      setOpenMobileGroup(expanded ? null : group.key)
                    }
                  >
                    {group.label}
                    <Icon name={expanded ? 'minus' : 'chevron-down'} size={17} />
                  </button>

                  {expanded && (
                    <div className="mobile-nav__sub" id={`mobile-${group.key}`}>
                      {group.items.map((item) => (
                        <NavLink
                          key={item.to}
                          to={item.to}
                          className={({ isActive }) =>
                            `mobile-nav__sub-link${isActive ? ' is-active' : ''}`
                          }
                          onClick={closeMobile}
                        >
                          {item.label}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <NavLink to="/blog" className="mobile-nav__link" onClick={closeMobile}>
              Blog
            </NavLink>
            <NavLink to="/faq" className="mobile-nav__link" onClick={closeMobile}>
              FAQ
            </NavLink>
            <NavLink to="/contact" className="mobile-nav__link" onClick={closeMobile}>
              Contact
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
}
