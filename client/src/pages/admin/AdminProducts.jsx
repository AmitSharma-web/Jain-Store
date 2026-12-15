import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ImagePlus, Pencil, Plus, Search, Trash2, Upload, X } from 'lucide-react';
import TextileArt from '../../components/TextileArt';
import Modal from '../../components/Modal';
import ConfirmDialog from '../../components/ConfirmDialog';
import { Spinner } from '../../components/Loader';
import { useToast } from '../../context/ToastContext';
import { api, uploadImage } from '../../lib/api';
import {
  CATEGORIES,
  CATEGORY_MAP,
  MOTIF_IDS,
  MOTIF_LABELS,
  PALETTE_IDS,
  TYPE_IDS,
  TYPE_LABELS,
  UNITS,
} from '../../lib/constants';
import { PALETTES } from '../../lib/palettes';
import { money } from '../../lib/format';

const BLANK = {
  name: '',
  category: 'mens-fabric',
  fabric: '',
  price: '',
  oldPrice: '',
  unit: 'per piece',
  colors: '',
  description: '',
  image: '',
  palette: 'emerald',
  motif: 'plain',
  type: 'bolt',
  featured: false,
  inStock: true,
};

function Toggle({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className={`toggle ${checked ? 'is-on' : ''}`}
      onClick={() => onChange(!checked)}
    >
      <span className="toggle__thumb" />
    </button>
  );
}

export default function AdminProducts() {
  const { push } = useToast();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(BLANK);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const fileRef = useRef(null);

  const load = useCallback(() => {
    setLoading(true);
    api('/products')
      .then((data) => setProducts(data.items || []))
      .catch((err) => push(err.message, 'error'))
      .finally(() => setLoading(false));
  }, [push]);

  useEffect(() => {
    load();
  }, [load]);

  const set = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  const openCreate = () => {
    setEditing(null);
    setForm(BLANK);
    setModalOpen(true);
  };

  const openEdit = (product) => {
    setEditing(product);
    setForm({
      ...BLANK,
      ...product,
      price: String(product.price ?? ''),
      oldPrice: product.oldPrice ? String(product.oldPrice) : '',
      colors: (product.colors || []).join(', '),
    });
    setModalOpen(true);
  };

  const submit = async (event) => {
    event.preventDefault();
    if (!form.name.trim()) {
      push('Give the piece a name first.', 'error');
      return;
    }
    if (form.price === '' || Number(form.price) < 0) {
      push('Add a valid price.', 'error');
      return;
    }
    setSaving(true);
    const payload = {
      ...form,
      price: Number(form.price),
      oldPrice: form.oldPrice === '' ? null : Number(form.oldPrice),
    };
    try {
      await api(editing ? `/products/${editing.id}` : '/products', {
        method: editing ? 'PUT' : 'POST',
        body: payload,
        auth: true,
      });
      push(editing ? 'The piece has been updated.' : 'A new piece has joined the collection.');
      setModalOpen(false);
      load();
    } catch (err) {
      push(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const data = await uploadImage(file);
      set('image', data.url);
      push('Photograph uploaded.');
    } catch (err) {
      push(err.message, 'error');
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await api(`/products/${deleteTarget.id}`, { method: 'DELETE', auth: true });
      push('The piece has been removed.');
      setDeleteTarget(null);
      load();
    } catch (err) {
      push(err.message, 'error');
    } finally {
      setDeleting(false);
    }
  };

  const visible = useMemo(() => {
    let items = [...products];
    if (filter !== 'all') items = items.filter((product) => product.category === filter);
    if (search.trim()) {
      const term = search.trim().toLowerCase();
      items = items.filter((product) =>
        [product.name, product.fabric, ...(product.colors || [])]
          .join(' ')
          .toLowerCase()
          .includes(term)
      );
    }
    return items;
  }, [products, filter, search]);

  return (
    <div className="admin-page">
      <div className="admin-page__head">
        <div>
          <p className="eyebrow">The collection</p>
          <h2>Pieces on the floor</h2>
          <p className="admin-page__sub">
            {products.length} {products.length === 1 ? 'piece' : 'pieces'} in the library.
            Upload a photograph or let the house artwork do the talking.
          </p>
        </div>
        <button type="button" className="btn btn--gold" onClick={openCreate}>
          <Plus size={15} strokeWidth={1.8} /> Add a piece
        </button>
      </div>

      <div className="admin-toolbar">
        <label className="search-field search-field--admin">
          <Search size={16} strokeWidth={1.5} />
          <input
            type="search"
            placeholder="Search by name, fabric or colour…"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Search products"
          />
          {search && (
            <button type="button" onClick={() => setSearch('')} aria-label="Clear search">
              <X size={14} />
            </button>
          )}
        </label>

        <div className="admin-filters">
          <button
            type="button"
            className={`chip chip--admin ${filter === 'all' ? 'is-active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              className={`chip chip--admin ${filter === category.id ? 'is-active' : ''}`}
              onClick={() => setFilter(category.id)}
            >
              {category.short}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="page-loader">
          <Spinner size={24} />
          <p>Opening the fabric drawers…</p>
        </div>
      ) : visible.length === 0 ? (
        <div className="panel panel--empty">
          <p>No pieces match that search.</p>
          <button type="button" className="btn btn--outline btn--sm" onClick={openCreate}>
            Add the first piece
          </button>
        </div>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Piece</th>
                <th>Collection</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Featured</th>
                <th aria-label="Actions" />
              </tr>
            </thead>
            <tbody>
              {visible.map((product) => (
                <tr key={product.id}>
                  <td>
                    <div className="admin-product">
                      <span className="admin-product__thumb">
                        {product.image ? (
                          <img src={product.image} alt="" />
                        ) : (
                          <TextileArt
                            palette={product.palette}
                            motif={product.motif}
                            type={product.type}
                            seal={false}
                            frame={false}
                          />
                        )}
                      </span>
                      <div>
                        <strong>{product.name}</strong>
                        <span>{product.fabric || '—'}</span>
                      </div>
                    </div>
                  </td>
                  <td>{CATEGORY_MAP[product.category]?.label || '—'}</td>
                  <td>
                    <strong>{money(product.price)}</strong>
                    <span className="admin-muted">{product.unit}</span>
                  </td>
                  <td>
                    {product.inStock ? (
                      <span className="pill pill--ok">In stock</span>
                    ) : (
                      <span className="pill">Made to order</span>
                    )}
                  </td>
                  <td>
                    {product.featured ? (
                      <span className="pill pill--gold">Signature</span>
                    ) : (
                      <span className="admin-muted">—</span>
                    )}
                  </td>
                  <td>
                    <div className="row-actions">
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={() => openEdit(product)}
                        aria-label={`Edit ${product.name}`}
                      >
                        <Pencil size={15} strokeWidth={1.5} />
                      </button>
                      <button
                        type="button"
                        className="icon-btn icon-btn--danger"
                        onClick={() => setDeleteTarget(product)}
                        aria-label={`Delete ${product.name}`}
                      >
                        <Trash2 size={15} strokeWidth={1.5} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit this piece' : 'Add a new piece'}
        subtitle={editing ? editing.name : 'The collection'}
        wide
        footer={
          <>
            <button
              type="button"
              className="btn btn--outline btn--sm"
              onClick={() => setModalOpen(false)}
              disabled={saving}
            >
              Cancel
            </button>
            <button
              type="submit"
              form="product-form"
              className="btn btn--gold btn--sm"
              disabled={saving}
            >
              {saving ? 'Saving…' : editing ? 'Save changes' : 'Add to collection'}
            </button>
          </>
        }
      >
        <form id="product-form" className="admin-form" onSubmit={submit}>
          <div className="admin-form__grid">
            <label className="field">
              <span>Piece name</span>
              <input
                type="text"
                value={form.name}
                onChange={(event) => set('name', event.target.value)}
                placeholder="e.g. Noor Chikankari Kurta"
                required
              />
            </label>
            <label className="field">
              <span>Collection</span>
              <select value={form.category} onChange={(event) => set('category', event.target.value)}>
                {CATEGORIES.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="admin-form__grid admin-form__grid--three">
            <label className="field">
              <span>Price (Rs)</span>
              <input
                type="number"
                min="0"
                value={form.price}
                onChange={(event) => set('price', event.target.value)}
                placeholder="8900"
                required
              />
            </label>
            <label className="field">
              <span>Compare-at (optional)</span>
              <input
                type="number"
                min="0"
                value={form.oldPrice}
                onChange={(event) => set('oldPrice', event.target.value)}
                placeholder="10500"
              />
            </label>
            <label className="field">
              <span>Sold as</span>
              <select value={form.unit} onChange={(event) => set('unit', event.target.value)}>
                {UNITS.map((unit) => (
                  <option key={unit} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="admin-form__grid">
            <label className="field">
              <span>Fabric / material</span>
              <input
                type="text"
                value={form.fabric}
                onChange={(event) => set('fabric', event.target.value)}
                placeholder="Hand-embroidered cotton voile"
              />
            </label>
            <label className="field">
              <span>Colours (comma separated)</span>
              <input
                type="text"
                value={form.colors}
                onChange={(event) => set('colors', event.target.value)}
                placeholder="Ivory, Powder Blue"
              />
            </label>
          </div>

          <label className="field">
            <span>Description</span>
            <textarea
              rows={4}
              value={form.description}
              onChange={(event) => set('description', event.target.value)}
              placeholder="The story of the piece — fabric, finish, how it wears."
            />
          </label>

          <div className="admin-form__section">
            <div className="admin-form__section-head">
              <p className="eyebrow">Artwork</p>
              <span>Upload a photograph, or compose a house swatch.</span>
            </div>

            <div className="artwork">
              <div className="artwork__preview">
                {form.image ? (
                  <img src={form.image} alt="Product preview" />
                ) : (
                  <TextileArt
                    palette={form.palette}
                    motif={form.motif}
                    type={form.type}
                    seal={false}
                  />
                )}
              </div>

              <div className="artwork__controls">
                <div className="field">
                  <span>Photograph</span>
                  <div className="upload-row">
                    <label className="upload-btn">
                      <input
                        ref={fileRef}
                        type="file"
                        accept="image/*"
                        onChange={handleUpload}
                        disabled={uploading}
                      />
                      {uploading ? <Spinner size={14} /> : <Upload size={15} strokeWidth={1.5} />}
                      {uploading ? 'Uploading…' : 'Upload image'}
                    </label>
                    {form.image && (
                      <button
                        type="button"
                        className="btn btn--outline btn--xs"
                        onClick={() => set('image', '')}
                      >
                        Remove
                      </button>
                    )}
                  </div>
                  <input
                    type="url"
                    value={form.image}
                    onChange={(event) => set('image', event.target.value)}
                    placeholder="…or paste an image URL"
                  />
                </div>

                <div className="field">
                  <span>Fabric palette</span>
                  <div className="palette-grid">
                    {PALETTE_IDS.map((id) => {
                      const palette = PALETTES[id];
                      return (
                        <button
                          key={id}
                          type="button"
                          className={`palette-chip ${form.palette === id ? 'is-active' : ''}`}
                          onClick={() => set('palette', id)}
                          aria-label={palette.name}
                          aria-pressed={form.palette === id}
                        >
                          <span
                            className="palette-chip__swatch"
                            style={{
                              background: `linear-gradient(135deg, ${palette.from}, ${palette.to})`,
                              color: palette.accent,
                            }}
                          >
                            ✦
                          </span>
                          <span>{palette.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="admin-form__grid">
                  <label className="field">
                    <span>Weave</span>
                    <select value={form.motif} onChange={(event) => set('motif', event.target.value)}>
                      {MOTIF_IDS.map((motif) => (
                        <option key={motif} value={motif}>
                          {MOTIF_LABELS[motif]}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="field">
                    <span>Silhouette</span>
                    <select value={form.type} onChange={(event) => set('type', event.target.value)}>
                      {TYPE_IDS.map((type) => (
                        <option key={type} value={type}>
                          {TYPE_LABELS[type]}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <p className="admin-hint">
                  <ImagePlus size={14} strokeWidth={1.4} />
                  Without a photo, this swatch becomes the product artwork across the
                  store.
                </p>
              </div>
            </div>
          </div>

          <div className="admin-toggles">
            <div className="toggle-row">
              <div>
                <strong>Feature in The Edit</strong>
                <span>Show this piece on the homepage and in the signature edit.</span>
              </div>
              <Toggle
                checked={form.featured}
                onChange={(value) => set('featured', value)}
                label="Feature in The Edit"
              />
            </div>
            <div className="toggle-row">
              <div>
                <strong>Ready to dispatch</strong>
                <span>Turn off for made-to-order or sold-out pieces.</span>
              </div>
              <Toggle
                checked={form.inStock}
                onChange={(value) => set('inStock', value)}
                label="In stock"
              />
            </div>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
        busy={deleting}
        title="Remove this piece?"
        message={
          deleteTarget
            ? `“${deleteTarget.name}” will be removed from the store. This cannot be undone.`
            : ''
        }
      />
    </div>
  );
}
