import { useState } from 'react';
import SearchBox from './SearchBox';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ShoppingBag, Menu as MenuIcon, X, User, LogOut, Heart, Package } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const baseLinks = [['/', 'Home'], ['/menu', 'Menu'], ['/#categories', 'Categories'], ['/offers', 'Offers'], ['/about', 'About'], ['/contact', 'Contact']];
const userLinks = [['/orders', 'My Orders'], ['/wishlist', 'Wishlist'], ['/account', 'Account']];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { count } = useCart();
  const { user, logout } = useAuth();
  const nav = useNavigate();
  const mobileLinks = user ? [...baseLinks, ...userLinks] : baseLinks;

  return (
    <header className="fb-header">
      <div className="fb-pill">
        <Link to="/" className="fb-logo">Fresh<i>Bite</i></Link>
        <nav className="fb-nav">
          {baseLinks.map(([to, label]) => to.includes('#')
            ? <Link key={to} to={to}>{label}</Link>
            : <NavLink key={to} to={to} end className={({ isActive }) => (isActive ? 'active' : '')}>{label}</NavLink>)}
        </nav>
        <SearchBox className="ml-auto hidden max-w-[12rem] flex-1 lg:block xl:max-w-xs" />
        <div className="ml-auto flex items-center gap-2.5 lg:ml-0">
          {user && (
            <div className="hidden items-center gap-2.5 md:flex">
              <Link to="/wishlist" className="fb-iconbtn" aria-label="Wishlist" title="Wishlist"><Heart className="h-[18px] w-[18px]" /></Link>
              <Link to="/orders" className="fb-iconbtn" aria-label="My orders" title="My orders"><Package className="h-[18px] w-[18px]" /></Link>
              <Link to="/account" className="fb-iconbtn" aria-label="Account" title={user.name}><User className="h-[18px] w-[18px]" /></Link>
            </div>
          )}
          <Link to="/cart" id="fb-cart" className="fb-iconbtn" aria-label="Cart">
            <ShoppingBag className="h-[18px] w-[18px]" />
            {count > 0 && <motion.b key={count} initial={{ scale: 1.8 }} animate={{ scale: 1 }}>{count}</motion.b>}
          </Link>
          <div className="hidden md:block">
            {user
              ? <button onClick={logout} className="fb-iconbtn" aria-label="Log out" title="Log out"><LogOut className="h-[18px] w-[18px]" /></button>
              : <Link to="/login" className="fb-btn fb-btn-gold fb-btn-sm">Sign in</Link>}
          </div>
          <button className="fb-iconbtn md:!hidden" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}</button>
        </div>
      </div>
      {open && (
        <div className="fb-mobile md:hidden">
          <SearchBox onDone={() => setOpen(false)} className="mb-2" />
          {mobileLinks.map(([to, label]) => <Link key={to} to={to} onClick={() => setOpen(false)}>{label}</Link>)}
          {user ? <button onClick={() => { logout(); setOpen(false); nav('/'); }}>Log out</button>
                : <Link to="/login" onClick={() => setOpen(false)} style={{ color: 'var(--gold2)', fontWeight: 700 }}>Sign in / Sign up</Link>}
        </div>
      )}
    </header>
  );
}
