import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronDown, Heart, Search, SlidersHorizontal, X } from 'lucide-react';
import PageHead from '../components/PageHead';
import ProductCard from '../components/ProductCard';
import Reveal from '../components/Reveal';
import { EmptyState, Spinner } from '../components/Loader';
import { WhatsAppIcon } from '../components/Icons';
import { useSettings } from '../context/SettingsContext';
import { useBag } from '../context/BagContext';
import { api } from '../lib/api';
import { CATEGORIES, CATEGORY_MAP, SORTS } from '../lib/constants';
import { waLink, whatsappGeneralMessage } from '../lib/format';

function SkeletonCard() {
  return (
    <div className="p-card p-card--skeleton" aria-hidden="true">
      <div className="skeleton skeleton--art" />
      <div className="p-card__body">
        <div className="skeleton skeleton--line skeleton--short" />
        <div className="skeleton skeleton--line" />
        <div className="skeleton skeleton--line skeleton--short" />
      </div>
    </div>
  );
}

export default function Shop() {
  const { category: categoryParam } = useParams();
  const { settings } = useSettings();
  const { isWishlisted } = useBag();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('newest');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);

  const activeCategory = CATEGORY_MAP[categoryParam] || null;

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');
    api('/products')
      .then((data) => {
        if (!cancelled) setProducts(data.items || []);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    setQuery('');
  }, [categoryParam]);

  const visible = useMemo(() => {
    let items = [...products];
    if (activeCategory) {
      items = items.filter((product) => product.category === activeCategory.id);
    }
    if (inStockOnly) {
      items = items.filter((product) => product.inStock);
    }
    if (savedOnly) {
      items = items.filter((product) => isWishlisted(product.id));
    }
    if (query.trim()) {
      const term = query.trim().toLowerCase();
      items = items.filter((product) =>
        [product.name, product.fabric, product.description, ...(product.colors || [])]
          .join(' ')
          .toLowerCase()
          .includes(term)
      );
    }
    switch (sort) {
      case 'price-asc':
        items.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        items.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        items.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        items.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
    return items;
  }, [products, activeCategory, query, sort, inStockOnly, savedOnly, isWishlisted]);

  return (
    <>
      <PageHead
        eyebrow={activeCategory ? 'The Collection' : 'The Fabric Library'}
        title={activeCategory ? activeCategory.label : 'Every piece, chosen by hand.'}
        lead={
          activeCategory
            ? activeCategory.blurb
            : 'Fabric for men, ready-to-wear for women, and a bridal room for the days that matter. Browse at your own pace — we are a message away when you are ready.'
        }
        palette={activeCategory?.palette || 'emerald'}
        motif={activeCategory?.motif || 'weave'}
      >
        <nav className="crumbs crumbs--light" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/collections">Collections</Link>
          {activeCategory && (
            <>
              <span>/</span>
              <span>{activeCategory.label}</span>
            </>
          )}
        </nav>
      </PageHead>

      <section className="shop section">
        <div className="container">
          <div className="shop__toolbar">
            <div className="shop__chips" role="tablist" aria-label="Filter by collection">
              <Link
                to="/collections"
                className={`chip ${!activeCategory ? 'is-active' : ''}`}
                role="tab"
                aria-selected={!activeCategory}
              >
                All pieces
              </Link>
              {CATEGORIES.map((category) => (
                <Link
                  key={category.id}
                  to={`/collections/${category.id}`}
                  className={`chip ${activeCategory?.id === category.id ? 'is-active' : ''}`}
                  role="tab"
                  aria-selected={activeCategory?.id === category.id}
                >
                  {category.short}
                </Link>
              ))}
            </div>

            <div className="shop__tools">
              <button
                type="button"
                className={`chip ${inStockOnly ? 'is-active' : ''}`}
                onClick={() => setInStockOnly((v) => !v)}
              >
                In stock
              </button>
              <button
                type="button"
                className={`chip ${savedOnly ? 'is-active' : ''}`}
                onClick={() => setSavedOnly((v) => !v)}
              >
                <Heart size={12} fill={savedOnly ? 'currentColor' : 'none'} /> Saved
              </button>
              <label className="search-field">
                <Search size={16} strokeWidth={1.5} />
                <input
                  type="search"
                  placeholder="Search fabric, colour, piece…"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  aria-label="Search the collection"
                />
                {query && (
                  <button type="button" onClick={() => setQuery('')} aria-label="Clear search">
                    <X size={14} />
                  </button>
                )}
              </label>

              <label className="select-field">
                <SlidersHorizontal size={15} strokeWidth={1.5} />
                <select
                  value={sort}
                  onChange={(event) => setSort(event.target.value)}
                  aria-label="Sort products"
                >
                  {SORTS.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <ChevronDown size={14} strokeWidth={1.5} className="select-field__chev" />
              </label>
            </div>
          </div>

          <div className="shop__meta">
            <p>
              {loading ? 'Gathering the pieces…' : `${visible.length} ${visible.length === 1 ? 'piece' : 'pieces'}`}
              {activeCategory ? ` in ${activeCategory.label}` : ''}
            </p>
            {query && <p className="shop__query">Results for “{query}”</p>}
          </div>

          {loading ? (
            <div className="products-grid">
              {Array.from({ length: 8 }).map((_, index) => (
                <SkeletonCard key={index} />
              ))}
            </div>
          ) : error ? (
            <EmptyState
              title="We couldn’t load the collection"
              message={error}
              action={
                <button type="button" className="btn btn--outline" onClick={() => window.location.reload()}>
                  Try again
                </button>
              }
            />
          ) : visible.length === 0 ? (
            <EmptyState
              icon={<Spinner size={0} />}
              title="Nothing here just yet"
              message="Try another colour or collection — or ask us directly, we may have it in the back."
              action={
                <div className="empty-state__actions">
                  <Link to="/collections" className="btn btn--outline btn--sm">
                    View all pieces
                  </Link>
                  <a
                    className="btn btn--gold btn--sm"
                    href={waLink(settings.whatsapp, whatsappGeneralMessage(settings))}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <WhatsAppIcon size={14} /> Ask us
                  </a>
                </div>
              }
            />
          ) : (
            <div className="products-grid">
              {visible.map((product, index) => (
                <Reveal key={product.id} delay={(index % 4) * 85}>
                  <ProductCard product={product} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="sourcing">
        <div className="container sourcing__inner">
          <div>
            <p className="eyebrow eyebrow--light">Sourced to order</p>
            <h2>Looking for a shade that isn’t here?</h2>
            <p>
              We source fabric to order for weddings, uniforms and special occasions.
              Share a reference and we’ll come back with options within 48 hours.
            </p>
          </div>
          <a
            className="btn btn--gold"
            href={waLink(
              settings.whatsapp,
              'Assalam-o-Alaikum! I am looking for a specific fabric. Could you help me source it?'
            )}
            target="_blank"
            rel="noreferrer"
          >
            <WhatsAppIcon size={16} /> Start a sourcing request
          </a>
        </div>
      </section>
    </>
  );
}
