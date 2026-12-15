import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useBag } from '../context/BagContext';
import { useSettings } from '../context/SettingsContext';
import { useToast } from '../context/ToastContext';
import { money, waLink } from '../lib/format';
import { WhatsAppIcon } from './Icons';

export default function BagDrawer() {
  const { items, bagOpen, setBagOpen, updateQty, removeFromBag, clearBag, bagTotal } = useBag();
  const { settings } = useSettings();
  const { notify } = useToast();
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', address: '', payment: 'COD' });

  useEffect(() => {
    if (!bagOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.__lenis?.stop();
    const onKey = (e) => {
      if (e.key === 'Escape') setBagOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.__lenis?.start();
      document.removeEventListener('keydown', onKey);
    };
  }, [bagOpen, setBagOpen]);

  if (!bagOpen) return null;

  const buildBagMessage = (withCustomer = false) => {
    const lines = items.map(
      (item, i) =>
        `${i + 1}. ${item.name} (${item.size}${item.color ? `, ${item.color}` : ''}) × ${item.qty} — ${money(item.price * item.qty)}`
    );
    const header = withCustomer
      ? `Assalam-o-Alaikum ${settings.storeName}! New order request:`
      : `Assalam-o-Alaikum ${settings.storeName}! I would like to enquire about these pieces in my bag:`;
    const customer = withCustomer
      ? `\n\nName: ${form.name}\nPhone: ${form.phone}\nAddress: ${form.address}\nPayment: ${form.payment}`
      : '';
    return `${header}\n\n${lines.join('\n')}\n\nEstimated Total: ${money(bagTotal)}${customer}`;
  };

  const submitOrderRequest = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.address.trim()) {
      notify('Please fill in your name, phone, and delivery address.', 'error');
      return;
    }
    const url = waLink(settings.whatsapp, buildBagMessage(true));
    window.open(url, '_blank', 'noopener,noreferrer');
    clearBag();
    setCheckoutOpen(false);
    setBagOpen(false);
    notify('Order summary opened in WhatsApp — our atelier will confirm shortly.', 'success');
  };

  return (
    <div className="bag-drawer" role="dialog" aria-modal="true" aria-label="Shopping bag">
      <div className="bag-drawer__backdrop" onClick={() => setBagOpen(false)} />
      <aside className="bag-drawer__panel">
        <div className="bag-drawer__head">
          <div>
            <p className="eyebrow">Your Selection</p>
            <h3>Shopping Bag ({items.length})</h3>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setBagOpen(false)}
            aria-label="Close bag"
          >
            <X size={18} />
          </button>
        </div>

        <div className="bag-drawer__body">
          {items.length === 0 ? (
            <div className="bag-drawer__empty">
              <ShoppingBag size={30} strokeWidth={1.2} />
              <h4>Your bag is empty</h4>
              <p>Add fabrics or ready-to-wear pieces to shortlist or order together.</p>
              <Link
                to="/collections"
                className="btn btn--gold btn--sm"
                onClick={() => setBagOpen(false)}
              >
                Explore collections
              </Link>
            </div>
          ) : (
            <ul className="bag-list">
              {items.map((item) => {
                const step = item.unit === 'per meter' ? 0.5 : 1;
                return (
                  <li className="bag-item" key={item.key}>
                    <Link
                      to={`/product/${item.id}`}
                      className="bag-item__thumb"
                      onClick={() => setBagOpen(false)}
                    >
                      {item.image ? (
                        <img src={item.image} alt={item.name} />
                      ) : (
                        <span>MB</span>
                      )}
                    </Link>
                    <div className="bag-item__info">
                      <div className="bag-item__top">
                        <Link
                          to={`/product/${item.id}`}
                          className="bag-item__name"
                          onClick={() => setBagOpen(false)}
                        >
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          className="bag-item__del"
                          onClick={() => removeFromBag(item.key)}
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                      <p className="bag-item__meta">
                        {item.size}
                        {item.color ? ` · ${item.color}` : ''}
                      </p>
                      <div className="bag-item__bottom">
                        <div className="bag-qty">
                          <button
                            type="button"
                            onClick={() => updateQty(item.key, -step)}
                            aria-label="Decrease quantity"
                          >
                            <Minus size={12} />
                          </button>
                          <span>
                            {item.qty}
                            {item.unit === 'per meter' ? 'm' : ''}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.key, step)}
                            aria-label="Increase quantity"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                        <strong className="bag-item__price">
                          {money(item.price * item.qty)}
                        </strong>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="bag-drawer__foot">
            <div className="bag-drawer__total">
              <span>Estimated total</span>
              <strong>{money(bagTotal)}</strong>
            </div>

            {checkoutOpen ? (
              <form className="bag-checkout" onSubmit={submitOrderRequest}>
                <input
                  type="text"
                  placeholder="Full name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
                <input
                  type="tel"
                  placeholder="Phone / WhatsApp number"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  required
                />
                <input
                  type="text"
                  placeholder="City & delivery address"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  required
                />
                <select
                  value={form.payment}
                  onChange={(e) => setForm({ ...form, payment: e.target.value })}
                  aria-label="Payment method"
                >
                  <option value="COD">Cash on Delivery (COD)</option>
                  <option value="Bank Transfer">Bank Transfer / Raast</option>
                  <option value="Card">Card / Online Payment Link</option>
                </select>
                <div className="bag-checkout__btns">
                  <button
                    type="button"
                    className="btn btn--outline btn--sm"
                    onClick={() => setCheckoutOpen(false)}
                  >
                    Back
                  </button>
                  <button type="submit" className="btn btn--gold btn--sm">
                    <WhatsAppIcon size={14} /> Confirm order
                  </button>
                </div>
              </form>
            ) : (
              <div className="bag-drawer__actions">
                <button
                  type="button"
                  className="btn btn--gold"
                  onClick={() => setCheckoutOpen(true)}
                >
                  Checkout / Order request
                </button>
                <a
                  href={waLink(settings.whatsapp, buildBagMessage(false))}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--outline btn--sm"
                >
                  <WhatsAppIcon size={14} /> Send bag to stylist
                </a>
              </div>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
