import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <>
      <div className="fb-strip" />
      <footer className="fb-footer">
        <div className="fb-wrap">
          <Link to="/" className="fb-logo">Fresh<i>Bite</i></Link>
          <nav>
            <Link to="/menu">Menu</Link><Link to="/offers">Offers</Link><Link to="/about">About</Link><Link to="/contact">Contact</Link>
          </nav>
          <p>Sukkur · Sindh · Pakistan</p>
          <p style={{ opacity: 0.7 }}>© {new Date().getFullYear()} FreshBite. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
