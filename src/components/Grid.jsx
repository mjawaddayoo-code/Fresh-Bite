import ProductCard from './ProductCard';

export default function Grid({ products, loading, empty = 'No items found.' }) {
  if (loading) return <div className="fb-grid">{Array.from({ length: 8 }).map((_, i) => <div key={i} className="skeleton h-80" />)}</div>;
  if (!products.length) return <p className="py-16 text-center text-slate-500">{empty}</p>;
  return <div className="fb-grid">{products.map((p) => <ProductCard key={p._id} p={p} />)}</div>;
}
