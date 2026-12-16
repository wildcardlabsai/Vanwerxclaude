import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router';
import { ExternalLink, Menu, Search, X } from 'lucide-react';
import { mainNav } from '../data/navigation';
import { settings } from '../data/settings';
import '../styles/header.css';
import { asset } from '../lib/asset';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Close menus on route change
  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('no-scroll', menuOpen);
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  const submitSearch = (e: FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop');
    setQuery('');
  };

  return (
    <header className={`header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container header__inner">
        <Link to="/" className="header__logo" aria-label="VANWERX home">
          <img src={asset(settings.logo)} alt="VANWERX Transporter Accessories" width="230" height="79" />
        </Link>

        <nav id="main-nav" className={`nav${menuOpen ? ' is-open' : ''}`} aria-label="Main">
          <ul>
            {mainNav.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.to === '/'}>
                  {item.label}
                </NavLink>
              </li>
            ))}
            {settings.etsyShopUrl && (
              <li>
                <a href={settings.etsyShopUrl} target="_blank" rel="noopener noreferrer" className="nav__etsy">
                  Etsy Store <ExternalLink aria-hidden="true" />
                </a>
              </li>
            )}
          </ul>
        </nav>

        <div className="header__actions">
          <button
            type="button"
            className="icon-btn"
            aria-label={searchOpen ? 'Close search' : 'Search products'}
            aria-expanded={searchOpen}
            aria-controls="site-search"
            onClick={() => setSearchOpen((o) => !o)}
          >
            {searchOpen ? <X /> : <Search />}
          </button>
          <button
            type="button"
            className="icon-btn nav-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <div id="site-search" className={`site-search${searchOpen ? ' is-open' : ''}`} hidden={!searchOpen}>
        <form className="container site-search__form" role="search" onSubmit={submitSearch}>
          <Search aria-hidden="true" />
          <label htmlFor="site-search-input" className="sr-only">Search products</label>
          <input
            ref={searchRef}
            id="site-search-input"
            type="search"
            placeholder="Search accessories, e.g. T5 phone holder"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit" className="btn btn--red">Search</button>
        </form>
      </div>

      {menuOpen && <div className="nav-backdrop" onClick={() => setMenuOpen(false)} aria-hidden="true" />}
    </header>
  );
}
