import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  MessageSquareQuote,
  Package,
  Plus,
  Settings,
  Sparkles,
  Star,
} from 'lucide-react';
import TextileArt from '../../components/TextileArt';
import Stars from '../../components/Stars';
import { Spinner } from '../../components/Loader';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { api } from '../../lib/api';
import { CATEGORIES, CATEGORY_MAP } from '../../lib/constants';
import { formatDate, money } from '../../lib/format';

export default function Dashboard() {
  const { admin } = useAuth();
  const { push } = useToast();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [approving, setApproving] = useState('');

  const load = () => {
    setLoading(true);
    api('/stats', { auth: true })
      .then(setData)
      .catch((err) => push(err.message, 'error'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const approve = async (id) => {
    setApproving(id);
    try {
      await api(`/reviews/${id}`, {
        method: 'PATCH',
        body: { approved: true },
        auth: true,
      });
      push('Review published to the store.');
      setData((current) => ({
        ...current,
        stats: {
          ...current.stats,
          pendingReviews: Math.max(0, current.stats.pendingReviews - 1),
          approvedReviews: current.stats.approvedReviews + 1,
        },
        recentReviews: current.recentReviews.map((review) =>
          review.id === id ? { ...review, approved: true } : review
        ),
      }));
    } catch (err) {
      push(err.message, 'error');
    } finally {
      setApproving('');
    }
  };

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const name = admin?.email?.split('@')[0] || 'there';

  if (loading && !data) {
    return (
      <div className="page-loader">
        <Spinner size={24} />
        <p>Reading the house ledger…</p>
      </div>
    );
  }

  const stats = data?.stats || {};
  const maxCategory = Math.max(1, ...Object.values(stats.categoryCounts || {}));

  const cards = [
    {
      label: 'Pieces on the floor',
      value: stats.products ?? 0,
      note: `${stats.inStock ?? 0} ready to dispatch`,
      icon: Package,
    },
    {
      label: 'Notes to read',
      value: stats.pendingReviews ?? 0,
      note: stats.pendingReviews ? 'Waiting for your approval' : 'All caught up',
      icon: MessageSquareQuote,
      highlight: stats.pendingReviews > 0,
    },
    {
      label: 'Average rating',
      value: stats.averageRating || '—',
      note: `${stats.approvedReviews ?? 0} published notes`,
      icon: Star,
    },
    {
      label: 'In The Edit',
      value: stats.featured ?? 0,
      note: 'Featured on the homepage',
      icon: Sparkles,
    },
  ];

  return (
    <div className="dash">
      <section className="dash-hero">
        <div>
          <p className="eyebrow">The house at a glance</p>
          <h2>
            {greeting}, <em>{name}</em>.
          </h2>
          <p>
            {stats.pendingReviews > 0
              ? `${stats.pendingReviews} client ${
                  stats.pendingReviews === 1 ? 'note is' : 'notes are'
                } waiting for a read.`
              : 'Everything is tidy. The collection is live and all notes have been read.'}
          </p>
        </div>
        <Link to="/admin/products" className="btn btn--gold">
          <Plus size={15} strokeWidth={1.8} /> Add a piece
        </Link>
      </section>

      <div className="stat-grid">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className={`stat-card ${card.highlight ? 'is-highlight' : ''}`}>
              <span className="stat-card__icon">
                <Icon size={19} strokeWidth={1.4} />
              </span>
              <p>{card.label}</p>
              <strong>{card.value}</strong>
              <span>{card.note}</span>
            </div>
          );
        })}
      </div>

      <div className="dash-grid">
        <section className="panel">
          <header className="panel__head">
            <div>
              <p className="eyebrow">The collection</p>
              <h3>Pieces by world</h3>
            </div>
            <Link to="/admin/products" className="text-link text-link--sm">
              Manage <ArrowRight size={13} />
            </Link>
          </header>
          <div className="cat-bars">
            {CATEGORIES.map((category) => {
              const count = stats.categoryCounts?.[category.id] || 0;
              return (
                <div className="cat-bar" key={category.id}>
                  <div className="cat-bar__top">
                    <span>{category.label}</span>
                    <strong>{count}</strong>
                  </div>
                  <span className="cat-bar__track">
                    <span
                      className="cat-bar__fill"
                      style={{ width: `${(count / maxCategory) * 100}%` }}
                    />
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        <section className="panel">
          <header className="panel__head">
            <div>
              <p className="eyebrow">Shortcuts</p>
              <h3>Keep things moving</h3>
            </div>
          </header>
          <div className="quick-links">
            <Link to="/admin/products" className="quick-link">
              <span className="quick-link__icon">
                <Package size={17} strokeWidth={1.4} />
              </span>
              <div>
                <strong>Add or edit a piece</strong>
                <span>Prices, fabric, artwork and stock</span>
              </div>
              <ArrowUpRight size={15} strokeWidth={1.4} />
            </Link>
            <Link to="/admin/reviews" className="quick-link">
              <span className="quick-link__icon">
                <MessageSquareQuote size={17} strokeWidth={1.4} />
              </span>
              <div>
                <strong>Read client notes</strong>
                <span>{stats.pendingReviews || 0} waiting for approval</span>
              </div>
              <ArrowUpRight size={15} strokeWidth={1.4} />
            </Link>
            <Link to="/admin/settings" className="quick-link">
              <span className="quick-link__icon">
                <Settings size={17} strokeWidth={1.4} />
              </span>
              <div>
                <strong>Update store details</strong>
                <span>WhatsApp, phone, hours and address</span>
              </div>
              <ArrowUpRight size={15} strokeWidth={1.4} />
            </Link>
          </div>
        </section>
      </div>

      <div className="dash-grid dash-grid--wide">
        <section className="panel">
          <header className="panel__head">
            <div>
              <p className="eyebrow">Client notes</p>
              <h3>Latest from the wall</h3>
            </div>
            <Link to="/admin/reviews" className="text-link text-link--sm">
              All reviews <ArrowRight size={13} />
            </Link>
          </header>

          <div className="mini-reviews">
            {(data?.recentReviews || []).map((review) => (
              <div className="mini-review" key={review.id}>
                <div className="mini-review__top">
                  <div>
                    <strong>{review.name}</strong>
                    <span>
                      {review.product || 'General note'} · {formatDate(review.createdAt)}
                    </span>
                  </div>
                  <Stars rating={review.rating} size={11} />
                </div>
                <p>“{review.text}”</p>
                <div className="mini-review__foot">
                  {review.approved ? (
                    <span className="pill pill--ok">
                      <Check size={11} /> Published
                    </span>
                  ) : (
                    <button
                      type="button"
                      className="btn btn--outline btn--xs"
                      onClick={() => approve(review.id)}
                      disabled={approving === review.id}
                    >
                      {approving === review.id ? 'Publishing…' : 'Approve & publish'}
                    </button>
                  )}
                </div>
              </div>
            ))}
            {(data?.recentReviews || []).length === 0 && (
              <p className="panel__empty">No client notes yet.</p>
            )}
          </div>
        </section>

        <section className="panel">
          <header className="panel__head">
            <div>
              <p className="eyebrow">Recently added</p>
              <h3>New on the floor</h3>
            </div>
            <Link to="/admin/products" className="text-link text-link--sm">
              All pieces <ArrowRight size={13} />
            </Link>
          </header>
          <div className="mini-products">
            {(data?.recentProducts || []).map((product) => (
              <Link to="/admin/products" key={product.id} className="mini-product">
                <span className="mini-product__thumb">
                  <TextileArt
                    palette={product.palette}
                    motif={product.motif}
                    type={product.type}
                    seal={false}
                    frame={false}
                  />
                </span>
                <div>
                  <strong>{product.name}</strong>
                  <span>{CATEGORY_MAP[product.category]?.label}</span>
                </div>
                <span className="mini-product__price">{money(product.price)}</span>
              </Link>
            ))}
            {(data?.recentProducts || []).length === 0 && (
              <p className="panel__empty">No products yet.</p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
