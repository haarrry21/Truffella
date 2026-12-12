import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './Nav.css';
import { useCart } from '../../Pages/Cart/CartContext'


const Nav = ({ onBookClick }) => {
  const { cartCount } = useCart()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const menu = useRef(null);
  const navbar = useRef(null);
  const profileMenu = useRef(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [isDarkTheme, setIsDarkTheme] = useState(() => localStorage.getItem('truffella-theme') === 'dark')

  const menuHandler = () => {
    menu.current?.classList.toggle('showNav');
  };

  useEffect(() => {
    menu.current?.classList.remove('showNav')
  }, [pathname])

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        navbar.current?.classList.add('navbarScroll');
      } else {
        navbar.current?.classList.remove('navbarScroll');
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle('darkTheme', isDarkTheme)
    localStorage.setItem('truffella-theme', isDarkTheme ? 'dark' : 'light')
  }, [isDarkTheme])

  useEffect(() => {
    const closeProfileMenu = (event) => {
      if (!profileMenu.current?.contains(event.target)) setIsProfileOpen(false)
    }
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setIsProfileOpen(false)
    }

    document.addEventListener('mousedown', closeProfileMenu)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('mousedown', closeProfileMenu)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [])

  return (
    <nav className="navWrapper" ref={navbar}>
      <div className="logo">
        <Link to="/">Truffella</Link>
      </div>

      <ul className="menuList" ref={menu} onClick={() => menu.current?.classList.remove('showNav')}>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/discover">Discover</Link></li>
        <li><Link to="/blog">Blog</Link></li>
        <li><Link to="/about">About Us</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        </ul>

      <div className="navBtnGroup">
      <button
        type="button"
        className="cartNavButton"
        onClick={() => navigate('/cart')}
        aria-label={`Cart with ${cartCount} items`}
      >
        <i className="ri-shopping-cart-line" aria-hidden="true"></i>
        {cartCount > 0 && <span className="cartCountBadge">{cartCount}</span>}
      </button>
      <div className="profileMenu" ref={profileMenu}>
        <button
          type="button"
          className="profileTrigger"
          onClick={() => setIsProfileOpen((isOpen) => !isOpen)}
          aria-expanded={isProfileOpen}
          aria-haspopup="menu"
          aria-label="Open profile menu"
        >
          <i className="ri-user-3-line" aria-hidden="true"></i>
        </button>
        {isProfileOpen && (
          <div className="profileDropdown" role="menu">
            <div className="profileHeader">
              <span className="profileAvatar">A</span>
              <div><strong>Guest User</strong><small>Welcome to Truffella</small></div>
            </div>
            <div className="profileDivider" />
            <Link to="/profile/personal-info" className="profileAction" role="menuitem" onClick={() => setIsProfileOpen(false)}><i className="ri-user-line" aria-hidden="true"></i>Personal info</Link>
            <Link to="/profile/security" className="profileAction" role="menuitem" onClick={() => setIsProfileOpen(false)}><i className="ri-shield-keyhole-line" aria-hidden="true"></i>Login &amp; Security</Link>
            <Link to="/profile/orders" className="profileAction" role="menuitem" onClick={() => setIsProfileOpen(false)}><i className="ri-shopping-bag-3-line" aria-hidden="true"></i>My Order</Link>
            <Link to="/profile/payments" className="profileAction" role="menuitem" onClick={() => setIsProfileOpen(false)}><i className="ri-receipt-line" aria-hidden="true"></i>My Payments</Link>
            <Link to="/profile/vouchers" className="profileAction" role="menuitem" onClick={() => setIsProfileOpen(false)}><i className="ri-coupon-3-line" aria-hidden="true"></i>My Vouchers</Link>
            <div className="profileDivider" />
            <div className="themeRow"><span><i className="ri-moon-line" aria-hidden="true"></i>Dark Theme</span><button type="button" className={`themeSwitch ${isDarkTheme ? 'isOn' : ''}`} onClick={() => setIsDarkTheme((isOn) => !isOn)} aria-label="Toggle dark theme" aria-pressed={isDarkTheme}><span /></button></div>
            <button type="button" className="profileAction logoutAction" role="menuitem" onClick={() => setIsProfileOpen(false)}><i className="ri-logout-box-r-line" aria-hidden="true"></i>Log Out</button>
          </div>
        )}
      </div>
        <button
          type="button"
          className="bars"
          onClick={menuHandler}
          aria-label="Toggle navigation menu"
        >
          <i className="ri-menu-4-line" aria-hidden="true"></i>
        </button>
      </div>
    </nav>
  );
};

export default Nav;