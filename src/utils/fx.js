// Little "item flies into the cart" animation with a gold sparkle burst.
export function flyToCart(fromEl, content, imageUrl) {
  const cart = document.getElementById('fb-cart');
  if (!fromEl || !cart || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  const s = fromEl.getBoundingClientRect(), c = cart.getBoundingClientRect();
  const fl = document.createElement('div');
  fl.style.cssText = `position:fixed;z-index:100;left:${s.left}px;top:${s.top}px;font-size:40px;pointer-events:none;width:48px;height:48px;line-height:48px;text-align:center;border-radius:50%;overflow:hidden`;
  if (imageUrl) { fl.innerHTML = `<img src="${imageUrl}" style="width:100%;height:100%;object-fit:cover" alt="">`; } else fl.textContent = content || '🍽️';
  document.body.appendChild(fl);
  fl.animate([
    { transform: 'scale(1)' },
    { transform: `translate(${(c.left - s.left) / 2}px,${c.top - s.top - 110}px) scale(1.2) rotate(160deg)` },
    { transform: `translate(${c.left - s.left}px,${c.top - s.top}px) scale(.2) rotate(360deg)`, opacity: 0.4 },
  ], { duration: 780, easing: 'ease-in' }).onfinish = () => {
    fl.remove();
    for (let i = 0; i < 18; i++) {
      const p = document.createElement('i');
      p.style.cssText = `position:fixed;z-index:100;width:7px;height:7px;border-radius:50%;pointer-events:none;background:${i % 3 ? '#D4AF5F' : '#F3DDA0'};left:${c.left + 22}px;top:${c.top + 22}px`;
      document.body.appendChild(p);
      const a = Math.random() * 6.28, r = 40 + Math.random() * 70;
      p.animate([{ transform: 'none' }, { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r}px) scale(0)`, opacity: 0 }], { duration: 800 + Math.random() * 400, easing: 'cubic-bezier(.1,.8,.3,1)' }).onfinish = () => p.remove();
    }
  };
}
