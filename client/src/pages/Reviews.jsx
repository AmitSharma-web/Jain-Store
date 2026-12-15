import { useEffect, useMemo, useState } from 'react';
import { Quote, Send, Star } from 'lucide-react';
import PageHead from '../components/PageHead';
import Reveal from '../components/Reveal';
import Stars from '../components/Stars';
import { Spinner } from '../components/Loader';
import { Ornament } from '../components/Icons';
import { useToast } from '../context/ToastContext';
import { api } from '../lib/api';
import { formatDate } from '../lib/format';

const EMPTY_FORM = { name: '', product: '', text: '', rating: 5 };

export default function Reviews() {
  const { push } = useToast();
  const [reviews, setReviews] = useState([]);
  const [meta, setMeta] = useState({ averageRating: 0, approvedCount: 0 });
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(EMPTY_FORM);
  const [hover, setHover] = useState(0);
  const [busy, setBusy] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    let cancelled = false;
    api('/reviews')
      .then((data) => {
        if (cancelled) return;
        setReviews(data.items || []);
        setMeta({
          averageRating: data.averageRating || 0,
          approvedCount: data.approvedCount || 0,
        });
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const distribution = useMemo(() => {
    const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews.forEach((review) => {
      const bucket = Math.min(5, Math.max(1, Math.round(review.rating)));
      counts[bucket] += 1;
    });
    return counts;
  }, [reviews]);

  const onSubmit = async (event) => {
    event.preventDefault();
    if (form.name.trim().length < 2) {
      push('Please share your name.', 'error');
      return;
    }
    if (form.text.trim().length < 10) {
      push('A few more words, please — at least 10 characters.', 'error');
      return;
    }
    setBusy(true);
    try {
      await api('/reviews', { method: 'POST', body: form });
      push('Thank you — your note is with us for a quick check.');
      setSubmitted(true);
      setForm(EMPTY_FORM);
    } catch (err) {
      push(err.message, 'error');
    } finally {
      setBusy(false);
    }
  };

  const total = reviews.length || 1;

  return (
    <>
      <PageHead
        eyebrow="Client Notes"
        title={
          <>
            Kind words, <em>honestly</em> shared.
          </>
        }
        lead="The pieces leave the house, but the stories come back. These are unedited notes from clients — and we read every single one."
        palette="plum"
        motif="zari"
      >
        <a href="#write" className="btn btn--ghost">
          Write a review <Send size={15} strokeWidth={1.6} />
        </a>
      </PageHead>

      <section className="section reviews-page">
        <div className="container">
          <div className="reviews-summary">
            <Reveal className="reviews-summary__score">
              <p className="eyebrow">Overall</p>
              <strong>{meta.averageRating || '—'}</strong>
              <Stars rating={meta.averageRating || 0} size={16} />
              <span>
                {meta.approvedCount
                  ? `${meta.approvedCount} published ${meta.approvedCount === 1 ? 'note' : 'notes'}`
                  : 'Be the first to share a note'}
              </span>
            </Reveal>

            <Reveal delay={80} className="reviews-summary__bars">
              {[5, 4, 3, 2, 1].map((star) => (
                <div className="rating-bar" key={star}>
                  <span className="rating-bar__label">
                    {star} <Star size={10} fill="currentColor" strokeWidth={0} />
                  </span>
                  <span className="rating-bar__track">
                    <span
                      className="rating-bar__fill"
                      style={{ width: `${((distribution[star] || 0) / total) * 100}%` }}
                    />
                  </span>
                  <span className="rating-bar__count">{distribution[star] || 0}</span>
                </div>
              ))}
            </Reveal>

            <Reveal delay={140} className="reviews-summary__note">
              <Ornament />
              <p>
                Every note is read by our team before it is published. We do not edit
                them — good or bad, they help us do better.
              </p>
            </Reveal>
          </div>

          {loading ? (
            <div className="page-loader">
              <Spinner size={24} />
              <p>Gathering client notes…</p>
            </div>
          ) : (
            <div className="reviews-masonry">
              {reviews.map((review, index) => (
                <Reveal key={review.id} delay={(index % 3) * 90} className="review-card review-card--full">
                  <Quote size={22} strokeWidth={1} className="review-card__quote" />
                  <Stars rating={review.rating} size={13} />
                  <p className="review-card__text">“{review.text}”</p>
                  <div className="review-card__foot">
                    <div>
                      <strong>{review.name}</strong>
                      <span>
                        {review.product || 'Meri Bulbul client'}
                        {review.createdAt ? ` · ${formatDate(review.createdAt)}` : ''}
                      </span>
                    </div>
                  </div>
                </Reveal>
              ))}

              {reviews.length === 0 && (
                <div className="reviews-empty">
                  <p className="eyebrow">A blank page</p>
                  <h3>No notes published yet.</h3>
                  <p>If you have taken a piece home, we would love to hear how it felt.</p>
                  <a href="#write" className="btn btn--outline">
                    Share your experience
                  </a>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <section className="section section--soft review-write" id="write">
        <div className="container review-write__grid">
          <Reveal className="review-write__intro">
            <p className="eyebrow">Share your experience</p>
            <h2>
              Tell us how it <em>felt</em>.
            </h2>
            <Ornament className="review-write__ornament" />
            <p>
              Your note helps another client choose with confidence — and helps us keep
              getting the little things right. It will appear once our team has read it.
            </p>
            <ul className="review-write__points">
              <li>Be honest about the fabric, fit and service.</li>
              <li>Mention the piece you took home, if you like.</li>
              <li>We never publish your contact details.</li>
            </ul>
          </Reveal>

          <Reveal delay={100} className="review-form-wrap">
            {submitted ? (
              <div className="review-thanks">
                <span className="review-thanks__icon">
                  <Send size={22} strokeWidth={1.3} />
                </span>
                <h3>Thank you for the note.</h3>
                <p>
                  It is with our team now. Once it has been read, it will join the wall of
                  client notes.
                </p>
                <button
                  type="button"
                  className="btn btn--outline btn--sm"
                  onClick={() => setSubmitted(false)}
                >
                  Write another
                </button>
              </div>
            ) : (
              <form className="review-form" onSubmit={onSubmit}>
                <div className="form-row">
                  <label className="field">
                    <span>Your name</span>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(event) => setForm({ ...form, name: event.target.value })}
                      placeholder="Ayesha K."
                      maxLength={80}
                      required
                    />
                  </label>
                  <label className="field">
                    <span>Piece (optional)</span>
                    <input
                      type="text"
                      value={form.product}
                      onChange={(event) => setForm({ ...form, product: event.target.value })}
                      placeholder="Noor Chikankari Kurta"
                      maxLength={120}
                    />
                  </label>
                </div>

                <fieldset className="field field--rating">
                  <legend>Your rating</legend>
                  <div className="star-picker" onMouseLeave={() => setHover(0)}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        className={`star-picker__star ${
                          (hover || form.rating) >= star ? 'is-on' : ''
                        }`}
                        onClick={() => setForm({ ...form, rating: star })}
                        onMouseEnter={() => setHover(star)}
                        aria-label={`${star} star${star > 1 ? 's' : ''}`}
                        aria-pressed={form.rating === star}
                      >
                        <Star size={24} strokeWidth={1.2} />
                      </button>
                    ))}
                    <span className="star-picker__label">{form.rating} / 5</span>
                  </div>
                </fieldset>

                <label className="field">
                  <span>Your note</span>
                  <textarea
                    rows={5}
                    value={form.text}
                    onChange={(event) => setForm({ ...form, text: event.target.value })}
                    placeholder="The fabric, the fit, the service — tell us what stayed with you."
                    maxLength={1200}
                    required
                  />
                  <small>{form.text.length}/1200</small>
                </label>

                <button type="submit" className="btn btn--gold" disabled={busy}>
                  {busy ? <Spinner size={16} /> : <Send size={15} strokeWidth={1.6} />}
                  {busy ? 'Sending…' : 'Submit your note'}
                </button>
                <p className="review-form__note">
                  By submitting, you agree to your note being published with your first
                  name.
                </p>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
