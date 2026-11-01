import { useState } from 'react';
import Modal from '../common/Modal';
import { submitReview } from '../../services/reviewService';
import { useUiStore } from '../../store/uiStore';

const STAR_PATH = 'm12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z';
const LABELS = ['', 'Poor', 'Not great', 'Good', 'Very good', 'Loved it'];
const MIN = 10;
const MAX = 1000;

/** target: { order, item: { pid, name } } — the cake being reviewed. */
export default function ReviewModal({ target, onClose, onSubmitted }) {
  const pushToast = useUiStore((s) => s.pushToast);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [text, setText] = useState('');
  const [occ, setOcc] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const shown = hover || rating;
  const len = text.trim().length;

  const submit = async (e) => {
    e.preventDefault();
    if (!rating) return setError('Tap the stars to give a rating.');
    if (len < MIN) return setError(`Tell us a little more — at least ${MIN} characters.`);
    setError('');
    setSaving(true);
    try {
      const review = await submitReview({ order: target.order.id, product: target.item.pid, rating, text: text.trim(), occ: occ.trim() });
      pushToast({ title: 'Thanks for your review!', subtitle: 'It will appear on the website once we have checked it.', kind: 'ok' });
      onSubmitted(review);
    } catch (err) {
      setError(err.message || 'Could not send your review. Please try again.');
      // Already reviewed elsewhere (another tab) — refresh the list so the button updates.
      if (err.status === 409) onSubmitted(null);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      open
      onClose={onClose}
      kicker={`Order ${target.order.code}`}
      title={`Review ${target.item.name}`}
      width={520}
      foot={
        <>
          <button type="button" className="btn btn-outline" onClick={onClose} disabled={saving}>Cancel</button>
          <button type="submit" form="review-form" className="btn btn-primary" disabled={saving}>{saving ? 'Sending…' : 'Submit review'}</button>
        </>
      }
    >
      <form id="review-form" className="stack gap-5" onSubmit={submit}>
        <div className="field">
          <label>Your rating</label>
          <div className="row gap-3 center wrap">
            <span className="star-input" role="radiogroup" aria-label="Rating" onMouseLeave={() => setHover(0)}>
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  role="radio"
                  aria-checked={rating === n}
                  aria-label={`${n} star${n === 1 ? '' : 's'}`}
                  className={n <= shown ? 'on' : ''}
                  onMouseEnter={() => setHover(n)}
                  onClick={() => { setRating(n); setError(''); }}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={STAR_PATH} /></svg>
                </button>
              ))}
            </span>
            <span className="small muted">{shown ? LABELS[shown] : 'Tap to rate'}</span>
          </div>
        </div>

        <div className="field">
          <label htmlFor="review-text">Your review</label>
          <textarea
            id="review-text"
            className="textarea"
            rows={5}
            maxLength={MAX}
            value={text}
            onChange={(e) => { setText(e.target.value); setError(''); }}
            placeholder="How did it taste? How did it look? Was it on time?"
          />
          <span className="field-hint">{len}/{MAX}</span>
        </div>

        <div className="field">
          <label htmlFor="review-occ">Occasion <span className="muted">(optional)</span></label>
          <input id="review-occ" className="input" maxLength={40} value={occ} onChange={(e) => setOcc(e.target.value)} placeholder="e.g. Birthday, Anniversary" />
          <span className="field-hint">Shown next to your name, e.g. “Priya · Birthday”.</span>
        </div>

        {error && <p className="small" role="alert" style={{ color: 'var(--c-error)', margin: 0 }}>{error}</p>}
      </form>
    </Modal>
  );
}
