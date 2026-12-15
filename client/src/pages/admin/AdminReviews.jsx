import { useCallback, useEffect, useMemo, useState } from 'react';
import { Check, Clock, Quote, Trash2, X } from 'lucide-react';
import Stars from '../../components/Stars';
import ConfirmDialog from '../../components/ConfirmDialog';
import { Spinner } from '../../components/Loader';
import { useToast } from '../../context/ToastContext';
import { api } from '../../lib/api';
import { formatDate } from '../../lib/format';

const TABS = [
  { id: 'all', label: 'All notes' },
  { id: 'pending', label: 'Pending' },
  { id: 'approved', label: 'Published' },
];

export default function AdminReviews() {
  const { push } = useToast();
  const [reviews, setReviews] = useState([]);
  const [tab, setTab] = useState('all');
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const load = useCallback(() => {
    setLoading(true);
    api('/reviews?all=1', { auth: true })
      .then((data) => setReviews(data.items || []))
      .catch((err) => push(err.message, 'error'))
      .finally(() => setLoading(false));
  }, [push]);

  useEffect(() => {
    load();
  }, [load]);

  const counts = useMemo(
    () => ({
      all: reviews.length,
      pending: reviews.filter((review) => !review.approved).length,
      approved: reviews.filter((review) => review.approved).length,
    }),
    [reviews]
  );

  const visible = useMemo(() => {
    if (tab === 'pending') return reviews.filter((review) => !review.approved);
    if (tab === 'approved') return reviews.filter((review) => review.approved);
    return reviews;
  }, [reviews, tab]);

  const toggleApproved = async (review) => {
    setBusy(review.id);
    const next = !review.approved;
    try {
      await api(`/reviews/${review.id}`, {
        method: 'PATCH',
        body: { approved: next },
        auth: true,
      });
      setReviews((items) =>
        items.map((item) => (item.id === review.id ? { ...item, approved: next } : item))
      );
      push(next ? 'The note is now live on the store.' : 'The note is back in pending.');
    } catch (err) {
      push(err.message, 'error');
    } finally {
      setBusy('');
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await api(`/reviews/${deleteTarget.id}`, { method: 'DELETE', auth: true });
      setReviews((items) => items.filter((item) => item.id !== deleteTarget.id));
      setDeleteTarget(null);
      push('The note has been deleted.');
    } catch (err) {
      push(err.message, 'error');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="admin-page">
      <div className="admin-page__head">
        <div>
          <p className="eyebrow">The wall of notes</p>
          <h2>Client reviews</h2>
          <p className="admin-page__sub">
            Read every note before it reaches the store. {counts.pending} waiting for you.
          </p>
        </div>
      </div>

      <div className="admin-tabs">
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`admin-tab ${tab === item.id ? 'is-active' : ''}`}
            onClick={() => setTab(item.id)}
          >
            {item.label}
            <span>{counts[item.id]}</span>
          </button>
        ))}
      </div>

      {loading ? (
        <div className="page-loader">
          <Spinner size={24} />
          <p>Reading the wall…</p>
        </div>
      ) : visible.length === 0 ? (
        <div className="panel panel--empty">
          <Quote size={22} strokeWidth={1.2} />
          <p>
            {tab === 'pending'
              ? 'Nothing waiting. Every note has been read.'
              : 'No notes in this view yet.'}
          </p>
        </div>
      ) : (
        <div className="admin-reviews">
          {visible.map((review) => (
            <article
              key={review.id}
              className={`admin-review ${review.approved ? 'is-approved' : 'is-pending'}`}
            >
              <div className="admin-review__head">
                <div>
                  <strong>{review.name}</strong>
                  <span>
                    <Clock size={11} strokeWidth={1.4} /> {formatDate(review.createdAt)}
                    {review.product ? ` · ${review.product}` : ''}
                  </span>
                </div>
                <Stars rating={review.rating} size={12} />
              </div>

              <p className="admin-review__text">“{review.text}”</p>

              <div className="admin-review__foot">
                {review.approved ? (
                  <span className="pill pill--ok">
                    <Check size={11} /> Published
                  </span>
                ) : (
                  <span className="pill pill--warn">Pending review</span>
                )}
                <div className="row-actions">
                  <button
                    type="button"
                    className={`btn btn--xs ${review.approved ? 'btn--outline' : 'btn--gold'}`}
                    onClick={() => toggleApproved(review)}
                    disabled={busy === review.id}
                  >
                    {busy === review.id ? (
                      'Saving…'
                    ) : review.approved ? (
                      <>
                        <X size={12} /> Unpublish
                      </>
                    ) : (
                      <>
                        <Check size={12} /> Approve &amp; publish
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    className="icon-btn icon-btn--danger"
                    onClick={() => setDeleteTarget(review)}
                    aria-label={`Delete note from ${review.name}`}
                  >
                    <Trash2 size={15} strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
        busy={deleting}
        title="Delete this note?"
        message={
          deleteTarget
            ? `The note from ${deleteTarget.name} will be permanently removed.`
            : ''
        }
      />
    </div>
  );
}
