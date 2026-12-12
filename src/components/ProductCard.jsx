import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, Heart, Check } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { rs } from '../services/api';
import { foodEmoji } from '../utils/food';
import { flyToCart } from '../utils/fx';

export default function ProductCard({ p }) {
  const { add } = useCart();
  const { ids, toggle } = useWishlist();
  const price = p.discountPrice || p.price;
  const [added, setAdded] = useState(false);
  const btn = useRef(null);
  const img = p.images?.[0]?.url;
  const emoji = foodEmoji(p.name, p.category?.name);
  const hasOptions = p.variants?.length > 0;

  const quickAdd = () => {
    flyToCart(btn.current, emoji, img);
    add({ product: p._id, name: p.name, slug: p.slug, image: img, unit: price, quantity: 1, variants: [], extras: [] });
    setAdded(true); setTimeout(() => setAdded(false), 1500);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.5 }} className="fb-card">
      <Link to={`/product/${p.slug}`} className={`fb-art ${img ? '' : 'noimg'}`}>
        {img ? <img src={img} alt={p.name} loading="lazy" /> : <span>{emoji}</span>}
        {p.percentOff > 0 && <div className="fb-off">−{p.percentOff}%</div>}
        <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggle(p._id); }} aria-label="Wishlist" className="fb-fav">
          <Heart className={`h-4 w-4 ${ids.has(p._id) ? 'fill-red-500 !text-red-500' : ''}`} />
        </button>
      </Link>
      <div className="fb-body">
        <small>{p.category?.name}</small>
        <Link to={`/product/${p.slug}`}><h3>{p.name}</h3></Link>
        <p className="line-clamp-2">{p.description}</p>
        <div className="fb-rate"><b>★ {p.numReviews ? p.rating.toFixed(1) : 'New'}</b>{p.numReviews ? ` · ${p.numReviews} reviews` : ''}</div>
        <div className="fb-price">
          <div><b>{rs(price)}</b>{p.discountPrice && <s>{rs(p.price)}</s>}</div>
          {p.stock < 1 ? <span className="fb-sold">Sold out</span>
            : hasOptions ? <Link to={`/product/${p.slug}`} className="fb-custom">Customize</Link>
            : <button ref={btn} onClick={quickAdd} className={`fb-add ${added ? 'done' : ''}`} aria-label={`Add ${p.name} to cart`}>{added ? <Check className="h-5 w-5" /> : <Plus className="h-5 w-5" />}</button>}
        </div>
      </div>
    </motion.div>
  );
}
