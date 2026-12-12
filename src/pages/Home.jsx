import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import api, { rs } from '../services/api';
import Grid from '../components/Grid';
import useSeo from '../hooks/useSeo';
import { foodEmoji } from '../utils/food';

const FALLBACK_CHIPS = ['🍔', '🍕', '🌯', '🍟'];
const rise = { initial: { opacity: 0, y: 36 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' }, transition: { duration: 0.6 } };

const Pic = ({ item }) => (item.img ? <img src={item.img} alt={item.name} className="fb-pic" /> : item.emoji);

export default function Home() {
  const [cats, setCats] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [deal, setDeal] = useState(null);
  const [tab, setTab] = useState('');
  const [tabItems, setTabItems] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dish, setDish] = useState(null);
  const [swap, setSwap] = useState(false);
  const cache = useRef({});
  const scene = useRef(null);
  const nav = useNavigate();
  const { hash } = useLocation();
  useSeo({ title: 'FreshBite – Premium Fast Food', description: 'Premium burgers, pizza, rolls and fast food delivered hot to your door.' });

  // Header "Categories" link goes to /#categories
  useEffect(() => { if (hash === '#categories') document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' }); }, [hash, cats.length]);

  // Everything on this page comes from the server
  useEffect(() => {
    Promise.all([api.get('/categories'), api.get('/products?featured=true&limit=8')])
      .then(([c, p]) => { setCats(c.data.categories); setFeatured(p.data.products); cache.current[''] = p.data.products; })
      .finally(() => setLoading(false));
    api.get('/products', { params: { discount: true, limit: 1, sort: 'popular' } }).then((r) => setDeal(r.data.products?.[0] || null)).catch(() => {});
  }, []);

  const pickTab = async (slug) => {
    setTab(slug);
    if (cache.current[slug]) { setTabItems(cache.current[slug]); return; }
    setTabItems(null);
    try {
      const r = await api.get('/products', { params: { category: slug, limit: 8 } });
      cache.current[slug] = r.data.products; setTabItems(r.data.products);
    } catch { setTabItems([]); }
  };
  const shown = tab ? tabItems : featured;

  // Real photos come from the admin panel: the category image, else a featured product image from that category.
  // The emoji is only shown while no photo has been uploaded.
  const chips = useMemo(() => {
    const list = cats.map((c) => ({
      id: c._id, name: c.name, emoji: foodEmoji(c.name),
      img: c.image?.url || featured.find((p) => p.category?.slug === c.slug && p.images?.[0]?.url)?.images[0].url,
    }));
    const picked = [...list.filter((x) => x.img), ...list.filter((x) => !x.img)].slice(0, 4);
    return picked.length >= 2 ? picked : FALLBACK_CHIPS.map((e) => ({ id: e, name: e, emoji: e }));
  }, [cats, featured]);
  const heroDish = chips.find((c) => c.id === dish) || chips[0];
  const orbs = chips.filter((c) => c.id !== heroDish.id).slice(0, 3);
  const totalDishes = cats.reduce((n, c) => n + (c.itemCount || 0), 0);
  const heroItem = featured[0];

  const choose = (id) => { if (id === heroDish.id) return; setSwap(true); setTimeout(() => setDish(id), 350); setTimeout(() => setSwap(false), 800); };
  const parallax = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    if (scene.current) scene.current.style.transform = `rotateY(${x * 22}deg) rotateX(${-y * 16}deg)`;
  };

  return (
    <div>
      {/* HERO */}
      <div className="fb-hero">
        <div className="fb-wrap fb-hero-in">
          <div>
            <span className="fb-eyebrow">✦ Gourmet fast food · Sukkur</span>
            <h1 className="fb-h1">Crafted with <em className="fb-gold">fire,</em><br />served with <em className="fb-gold">style.</em></h1>
            <p className="fb-lead">Premium burgers, pizza and signature rolls — made fresh to order and delivered hot to your door.</p>
            <div className="fb-cta"><Link to="/menu" className="fb-btn fb-btn-gold">Order Now →</Link><a href="#categories" className="fb-btn fb-btn-ghost" onClick={(e) => { e.preventDefault(); document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' }); }}>View Menu</a></div>
            <div className="fb-chips">Pick a favourite
              {chips.map((c) => <button key={c.id} className={`fb-chip ${heroDish.id === c.id ? 'on' : ''}`} onClick={() => choose(c.id)} aria-label={`Show ${c.name}`} title={c.name}><Pic item={c} /></button>)}
            </div>
            <div className="fb-stats">
              <div><b>{cats.length || '—'}</b><span>Categories</span></div>
              <div><b>{totalDishes || '—'}</b><span>Dishes</span></div>
              <div><b>COD</b><span>Pay on delivery</span></div>
            </div>
          </div>
          <div className="fb-stage" onMouseMove={parallax} onMouseLeave={() => { if (scene.current) scene.current.style.transform = ''; }}>
            <div className="fb-scene" ref={scene}>
              <svg className="fb-ringtxt" viewBox="0 0 500 500" aria-hidden="true"><defs><path id="fbc" d="M250 250 m-232 0 a232 232 0 1 1 464 0 a232 232 0 1 1 -464 0" /></defs><text><textPath href="#fbc">FRESH ✦ HOT ✦ LOADED ✦ PREMIUM ✦ FRESH ✦ HOT ✦ LOADED ✦ PREMIUM ✦</textPath></text></svg>
              <div className="fb-halo" />
              <div className={`fb-dish ${swap ? 'swap' : ''}`} onClick={() => nav('/menu')}><Pic item={heroDish} /></div>
              {orbs.map((c, i) => <div key={c.id} className={`fb-orb fb-o${i + 1}`}><Pic item={c} /></div>)}
              {heroItem && <Link to={`/product/${heroItem.slug}`} className="fb-tagc"><b>{rs(heroItem.discountPrice || heroItem.price)}</b>{heroItem.name}</Link>}
            </div>
          </div>
        </div>
        <div className="fb-strip" />
      </div>

      {/* CATEGORIES (clickable -> that category's items) */}
      <section id="categories" className="fb-section" style={{ scrollMarginTop: 90 }}>
        <div className="fb-wrap">
          <motion.div {...rise} className="fb-head"><div><span className="fb-eyebrow">The Menu</span><h2>Explore by <em className="fb-gold">craving</em></h2></div></motion.div>
          <div className="fb-clist">
            {loading && Array.from({ length: 5 }).map((_, i) => <div key={i} className="skeleton my-3 h-16" />)}
            {cats.map((c, i) => (
              <motion.div key={c._id} {...rise} transition={{ duration: 0.5, delay: Math.min(i, 4) * 0.05 }}>
                <Link to={`/category/${c.slug}`} className="fb-crow">
                  <span className="n">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{c.name}</h3>
                  <small>{c.itemCount} {c.itemCount === 1 ? 'dish' : 'dishes'}</small>
                  <span className="ico">{c.image?.url ? <img src={c.image.url} alt="" loading="lazy" /> : foodEmoji(c.name)}</span>
                </Link>
              </motion.div>
            ))}
            {!loading && cats.length === 0 && <p className="py-10 text-center text-slate-500">Menu categories will appear here soon.</p>}
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <section className="fb-section fb-alt">
        <div className="fb-wrap">
          <motion.div {...rise} className="fb-head">
            <div><span className="fb-eyebrow">Customer favourites</span><h2>Chef’s <em className="fb-gold">selection</em></h2></div>
            {cats.length > 0 && (
              <div className="fb-tabs">
                <button className={`fb-tab ${tab === '' ? 'on' : ''}`} onClick={() => pickTab('')}>All</button>
                {cats.slice(0, 5).map((c) => <button key={c._id} className={`fb-tab ${tab === c.slug ? 'on' : ''}`} onClick={() => pickTab(c.slug)}>{c.name}</button>)}
              </div>
            )}
          </motion.div>
          <Grid key={tab} products={shown || []} loading={loading || shown === null} empty={tab ? 'Nothing in this category yet.' : 'No featured items yet.'} />
          <div className="mt-10 text-center"><Link to={tab ? `/category/${tab}` : '/menu'} className="fb-btn fb-btn-ghost">View all →</Link></div>
        </div>
      </section>

      {/* WHY */}
      <section className="fb-section">
        <div className="fb-wrap">
          <motion.div {...rise} className="fb-head"><div><span className="fb-eyebrow">Why FreshBite</span><h2>The <em className="fb-gold">premium</em> difference</h2></div></motion.div>
          <div className="fb-why">
            {[['🔥', 'Fired to order', 'Nothing sits under a lamp. Every item is cooked the moment you order.'], ['🥩', 'Quality ingredients', 'Fresh ingredients and house-made sauces in every single bite.'], ['🛵', 'Delivered hot', 'Careful packaging and live order tracking keep your food hot and you informed.']].map(([i, t, d], k) => (
              <motion.div key={t} {...rise} transition={{ duration: 0.5, delay: k * 0.1 }} className="fb-feat"><i>{i}</i><h3>{t}</h3><p>{d}</p></motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* DEAL (real discounted product from the server when there is one) */}
      <section className="fb-section" style={{ paddingTop: 10 }}>
        <div className="fb-wrap">
          <motion.div {...rise} className="fb-deal">
            <div>
              <span className="fb-eyebrow">{deal ? 'Special offer' : 'Hungry?'}</span>
              {deal ? (
                <>
                  <h2>{deal.name}<br /><em className="fb-gold" style={{ fontStyle: 'italic', fontWeight: 500 }}>{rs(deal.discountPrice || deal.price)}</em></h2>
                  <p>{deal.percentOff > 0 ? `Save ${deal.percentOff}% right now — was ${rs(deal.price)}. ` : ''}{deal.description?.slice(0, 110)}</p>
                  <Link to={`/product/${deal.slug}`} className="fb-btn fb-btn-gold">Grab this deal →</Link>
                </>
              ) : (
                <>
                  <h2>Your next favourite is <em className="fb-gold" style={{ fontStyle: 'italic', fontWeight: 500 }}>one click away</em></h2>
                  <p>Browse the full menu and get it delivered hot to your door.</p>
                  <Link to="/menu" className="fb-btn fb-btn-gold">Browse menu →</Link>
                </>
              )}
            </div>
            <div className="fb-big">{deal?.images?.[0]?.url ? <img src={deal.images[0].url} alt={deal.name} /> : foodEmoji(deal?.name, deal?.category?.name) === '🍽️' ? '🍔' : foodEmoji(deal?.name, deal?.category?.name)}</div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
