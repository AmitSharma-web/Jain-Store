import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Check,
  ChevronDown,
  Heart,
  Phone,
  Ruler,
  Scissors,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import TextileArt from '../components/TextileArt';
import ProductCard from '../components/ProductCard';
import Reveal from '../components/Reveal';
import SizeGuideModal from '../components/SizeGuideModal';
import { EmptyState, PageLoader } from '../components/Loader';
import { WhatsAppIcon } from '../components/Icons';
import { useSettings } from '../context/SettingsContext';
import { useBag } from '../context/BagContext';
import { api } from '../lib/api';
import { CATEGORY_MAP } from '../lib/constants';
import {
  money,
  telLink,
  waLink,
  whatsappProductMessage,
} from '../lib/format';

const COLOR_HEX = {
  charcoal: '#3A3A3A',
  camel: '#B08B5E',
  ivory: '#EFE6D5',
  graphite: '#33363A',
  navy: '#1D2A3A',
  sand: '#CBB58F',
  stone: '#B9B1A3',
  slate: '#4A4E52',
  beige: '#D3C1A5',
  black: '#151515',
  'powder blue': '#B7C9D6',
  rose: '#C98B7A',
  sage: '#9CAF9B',
  butter: '#E9D9A6',
  'dusty rose': '#C69A93',
  lilac: '#B7A6C7',
  oat: '#DED3BD',
  chalk: '#F2EEE4',
  clay: '#B08972',
  amber: '#C98A3E',
  bronze: '#8C6239',
  emerald: '#1F5A49',
  midnight: '#1B2534',
  wine: '#5A1F2B',
  gold: '#C9A96A',
  champagne: '#E5D3B3',
  pearl: '#EFE9DD',
  crimson: '#8E1F2F',
  'deep maroon': '#5A1520',
  'antique gold': '#B08D4F',
};

const hexFor = (name) => COLOR_HEX[String(name).toLowerCase().trim()] || '#B08A4F';

export default function ProductDetail() {
  const { id } = useParams();
  const { settings } = useSettings();
  const { addToBag, toggleWishlist, isWishlisted } = useBag();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [view, setView] = useState(0);
  const [imageFailed, setImageFailed] = useState(false);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');
    setView(0);
    setImageFailed(false);

    api(`/products/${id}`)
      .then((data) => {
        if (cancelled) return;
        setProduct(data.product);
        setSelectedColor(data.product.colors?.[0] || '');
        setSelectedSize(data.product.unit === 'per meter' ? '2.5m' : 'M');
        document.title = `${data.product.name} — Meri Bulbul`;
        return api(`/products?category=${data.product.category}`);
      })
      .then((data) => {
        if (cancelled || !data) return;
        setRelated((data.items || []).filter((item) => item.id !== id).slice(0, 4));
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
      document.title = 'Meri Bulbul — The Fabric House';
    };
  }, [id]);

  if (loading) {
    return (
      <div className="product-page">
        <PageLoader label="Unfolding the piece…" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="product-page container">
        <EmptyState
          title="This piece has moved"
          message={error || 'We couldn’t find that product. It may have been retired from the collection.'}
          action={
            <Link to="/collections" className="btn btn--gold">
              Back to the collection
            </Link>
          }
        />
      </div>
    );
  }

  const category = CATEGORY_MAP[product.category];
  const showImage = Boolean(product.image) && !imageFailed;
  const swatches = [
    { key: 'piece', type: product.type, motif: product.motif, label: 'The piece' },
    { key: 'weave', type: null, motif: 'weave', label: 'The weave' },
    { key: 'zari', type: null, motif: 'zari', label: 'The detail' },
    { key: 'plain', type: null, motif: 'plain', label: 'The drape' },
  ];

  return (
    <div className="product-page">
      <div className="container">
        <nav className="crumbs product-page__crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/collections">Collections</Link>
          {category && (
            <>
              <span>/</span>
              <Link to={`/collections/${category.id}`}>{category.label}</Link>
            </>
          )}
          <span>/</span>
          <span>{product.name}</span>
        </nav>

        <div className="product">
          <div className="product__media">
            <div className="product__art">
              {showImage ? (
                <img
                  src={product.image}
                  alt={product.name}
                  onError={() => setImageFailed(true)}
                />
              ) : (
                <TextileArt
                  palette={product.palette}
                  motif={swatches[view].motif}
                  type={swatches[view].type}
                  label={`${product.name} — ${swatches[view].label}`}
                />
              )}
              {!product.inStock && <span className="product__soldout">Made to order</span>}
            </div>

            {!showImage && (
              <div className="product__swatches" role="tablist" aria-label="Fabric views">
                {swatches.map((swatch, index) => (
                  <button
                    key={swatch.key}
                    type="button"
                    className={`product__swatch ${view === index ? 'is-active' : ''}`}
                    onClick={() => setView(index)}
                    role="tab"
                    aria-selected={view === index}
                    aria-label={swatch.label}
                  >
                    <TextileArt
                      palette={product.palette}
                      motif={swatch.motif}
                      type={swatch.type}
                      seal={false}
                      frame={false}
                    />
                    <span>{swatch.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="product__info">
            <p className="eyebrow">{category?.label || 'Meri Bulbul'}</p>
            <h1 className="product__title">{product.name}</h1>

            <div className="product__price">
              <strong>{money(product.price)}</strong>
              {product.oldPrice ? <s>{money(product.oldPrice)}</s> : null}
              <span>{product.unit}</span>
            </div>

            <p className="product__desc">{product.description}</p>

            <dl className="product__meta">
              <div>
                <dt>Fabric</dt>
                <dd>{product.fabric || '—'}</dd>
              </div>
              <div>
                <dt>Sold as</dt>
                <dd>{product.unit}</dd>
              </div>
              <div>
                <dt>Colours</dt>
                <dd className="product__colors">
                  {(product.colors || []).map((color) => (
                    <span key={color} className="product__color">
                      <i style={{ background: hexFor(color) }} />
                      {color}
                    </span>
                  ))}
                  {(!product.colors || product.colors.length === 0) && '—'}
                </dd>
              </div>
              <div>
                <dt>Availability</dt>
                <dd className={product.inStock ? 'is-in' : 'is-order'}>
                  {product.inStock ? (
                    <>
                      <Check size={13} strokeWidth={2} /> In the atelier
                    </>
                  ) : (
                    'Made to order · 6–8 weeks'
                  )}
                </dd>
              </div>
            </dl>

            <div className="product__selectors">
              {product.colors?.length > 0 && (
                <div className="product__selector">
                  <span className="product__selector-label">
                    Shade: <strong>{selectedColor || product.colors[0]}</strong>
                  </span>
                  <div className="product__color-pills">
                    {product.colors.map((color) => (
                      <button
                        key={color}
                        type="button"
                        className={`product__color-pill ${
                          (selectedColor || product.colors[0]) === color ? 'is-active' : ''
                        }`}
                        onClick={() => setSelectedColor(color)}
                      >
                        <i style={{ background: hexFor(color) }} />
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="product__selector">
                <div className="product__selector-head">
                  <span className="product__selector-label">
                    {product.unit === 'per meter' ? 'Length' : 'Unisex Size'}:{' '}
                    <strong>{selectedSize}</strong>
                  </span>
                  <button
                    type="button"
                    className="product__size-link"
                    onClick={() => setSizeGuideOpen(true)}
                  >
                    <Ruler size={13} /> Size &amp; fit guide
                  </button>
                </div>
                <div className="product__size-pills">
                  {(product.unit === 'per meter'
                    ? ['1m', '2.5m', '4m', '5m']
                    : ['XS', 'S', 'M', 'L', 'XL', 'XXL']
                  ).map((option) => (
                    <button
                      key={option}
                      type="button"
                      className={`product__size-pill ${selectedSize === option ? 'is-active' : ''}`}
                      onClick={() => setSelectedSize(option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="product__actions">
              <button
                type="button"
                className="btn btn--gold"
                onClick={() =>
                  addToBag(product, {
                    size: selectedSize,
                    color: selectedColor || product.colors?.[0] || '',
                    qty: product.unit === 'per meter' ? Number.parseFloat(selectedSize) || 1 : 1,
                  })
                }
              >
                <ShoppingBag size={16} /> Add to bag
              </button>
              <button
                type="button"
                className={`btn btn--outline ${isWishlisted(product.id) ? 'is-saved' : ''}`}
                onClick={() => toggleWishlist(product)}
              >
                <Heart
                  size={15}
                  strokeWidth={1.6}
                  fill={isWishlisted(product.id) ? 'currentColor' : 'none'}
                />
                {isWishlisted(product.id) ? 'Saved' : 'Save'}
              </button>
              <a
                className="btn btn--outline"
                href={waLink(settings.whatsapp, whatsappProductMessage(settings, product))}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppIcon size={16} /> WhatsApp
              </a>
              <a className="btn btn--outline" href={telLink(settings.phone)}>
                <Phone size={15} strokeWidth={1.6} /> Call
              </a>
            </div>
            <p className="product__fineprint">
              Price is for fabric only. Stitching and bridal fittings are quoted
              separately — ask us for an estimate.
            </p>

            <div className="product__assurances">
              <span>
                <Scissors size={16} strokeWidth={1.3} /> In-house tailoring
              </span>
              <span>
                <Truck size={16} strokeWidth={1.3} /> Nationwide delivery
              </span>
              <span>
                <Ruler size={16} strokeWidth={1.3} /> Personal fitting
              </span>
            </div>

            <div className="accordions">
              <details className="accordion" open>
                <summary>
                  The details <ChevronDown size={16} strokeWidth={1.4} />
                </summary>
                <div className="accordion__body">
                  <p>{product.description}</p>
                  <ul>
                    <li>Collection: {category?.label}</li>
                    <li>Fabric: {product.fabric}</li>
                    <li>Sold as: {product.unit}</li>
                    {product.colors?.length > 0 && <li>Shades: {product.colors.join(', ')}</li>}
                  </ul>
                </div>
              </details>

              <details className="accordion">
                <summary>
                  Care &amp; keeping <ChevronDown size={16} strokeWidth={1.4} />
                </summary>
                <div className="accordion__body">
                  <p>
                    Dry clean recommended for silks, chiffons, velvets and embroidered
                    pieces. Cottons and linens may be hand-washed cold and dried in shade.
                    Store folded with a muslin cloth; avoid direct perfume on zari.
                  </p>
                </div>
              </details>

              <details className="accordion">
                <summary>
                  Stitching &amp; fittings <ChevronDown size={16} strokeWidth={1.4} />
                </summary>
                <div className="accordion__body">
                  <p>
                    Our in-house atelier offers stitching, alterations and bridal
                    fittings. Share your measurements on WhatsApp or book a fitting at the
                    Lahore studio. Turnaround is typically 7–14 days; bridal is 6–8 weeks.
                  </p>
                </div>
              </details>

              <details className="accordion">
                <summary>
                  Delivery &amp; exchanges <ChevronDown size={16} strokeWidth={1.4} />
                </summary>
                <div className="accordion__body">
                  <p>
                    Nationwide delivery in 3–5 working days; Lahore same-day on request.
                    Unstitched fabric may be exchanged within 7 days in its original
                    condition. Made-to-order and stitched pieces are final sale.
                  </p>
                </div>
              </details>
            </div>

            <div className="product__stamp">
              <BadgeCheck size={18} strokeWidth={1.2} />
              <span>
                Every piece is inspected by hand before it leaves the house.
              </span>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="section related">
          <div className="container">
            <div className="related__head">
              <div>
                <p className="eyebrow">You may also like</p>
                <h2>
                  From the same <em>collection</em>.
                </h2>
              </div>
              <Link to={`/collections/${product.category}`} className="text-link">
                View all <ArrowRight size={15} strokeWidth={1.5} />
              </Link>
            </div>
            <div className="products-grid">
              {related.map((item, index) => (
                <Reveal key={item.id} delay={index * 85}>
                  <ProductCard product={item} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="container product-page__back">
        <Link to="/collections" className="text-link">
          <ArrowLeft size={15} strokeWidth={1.5} /> Back to the collection
        </Link>
      </div>

      <SizeGuideModal open={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />
    </div>
  );
}
