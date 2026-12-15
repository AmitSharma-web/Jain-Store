import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Heart, ShoppingBag } from 'lucide-react';
import TextileArt from './TextileArt';
import { CATEGORY_MAP } from '../lib/constants';
import { money } from '../lib/format';
import { useBag } from '../context/BagContext';

export default function ProductCard({ product }) {
  const category = CATEGORY_MAP[product.category];
  const [imageFailed, setImageFailed] = useState(false);
  const { addToBag, toggleWishlist, isWishlisted } = useBag();
  const showImage = Boolean(product.image) && !imageFailed;
  const saved = isWishlisted(product.id);

  return (
    <article className="p-card">
      <Link
        className="p-card__media"
        to={`/product/${product.id}`}
      >
        <div className="p-card__art">
          {showImage ? (
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <TextileArt
              palette={product.palette}
              motif={product.motif}
              type={product.type}
              label={`${product.name} — illustrated fabric swatch`}
            />
          )}
        </div>
        <span className="p-card__veil" />
        <span className="p-card__view">
          View piece <ArrowUpRight size={14} strokeWidth={1.5} />
        </span>
        {!product.inStock ? (
          <span className="p-card__tag p-card__tag--out">Sold out</span>
        ) : product.oldPrice ? (
          <span className="p-card__tag">Sale</span>
        ) : product.featured ? (
          <span className="p-card__tag">Signature</span>
        ) : null}
      </Link>

      <button
        type="button"
        className={`p-card__wish ${saved ? 'is-saved' : ''}`}
        onClick={() => toggleWishlist(product)}
        aria-label={saved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
      >
        <Heart size={15} strokeWidth={1.6} fill={saved ? 'currentColor' : 'none'} />
      </button>

      <div className="p-card__body">
        <p className="p-card__cat">{category?.label || 'Meri Bulbul'}</p>
        <div className="p-card__row">
          <h3 className="p-card__name">
            <Link to={`/product/${product.id}`}>{product.name}</Link>
          </h3>
          <p className="p-card__price">
            {money(product.price)}
            {product.oldPrice ? (
              <span className="p-card__old">{money(product.oldPrice)}</span>
            ) : null}
          </p>
        </div>
        <div className="p-card__meta">
          <span className="p-card__fabric">{product.fabric || product.unit}</span>
          <button
            type="button"
            className="p-card__bag"
            onClick={() => addToBag(product)}
            aria-label={`Add ${product.name} to bag`}
          >
            <ShoppingBag size={12} strokeWidth={1.7} /> Add
          </button>
        </div>
      </div>
    </article>
  );
}
