import { useState } from 'react';
import Modal from '../common/Modal';
import Icon from '../common/Icon';
import { useContentStore } from '../../store/contentStore';
import { telHref } from '../../utils/format';
import { deliverySlots, isDateAvailable, isSlotAvailable } from '../../utils/delivery';

const DOW = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

function buildDays(monthDate) {
  const year = monthDate.getFullYear();
  const month = monthDate.getMonth();
  const firstDow = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < firstDow; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));
  return cells;
}

export default function DeliveryCalendarModal({ open, onClose, date, slot, onPick }) {
  const settings = useContentStore((s) => s.settings);
  const phone = settings?.phones?.[0];
  const slots = deliverySlots(settings);
  const now = new Date();
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);
  const [monthDate, setMonthDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [pickedDate, setPickedDate] = useState(date);
  const [pickedSlot, setPickedSlot] = useState(slot);

  const days = buildDays(monthDate);
  const monthLabel = monthDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  return (
    <Modal
      open={open}
      onClose={onClose}
      kicker="Delivery"
      title="Choose date & slot"
      foot={
        <button
          className="btn btn-primary btn-block"
          disabled={!pickedDate || !pickedSlot || !isSlotAvailable(pickedDate, pickedSlot, settings, now)}
          onClick={() => onPick(pickedDate, pickedSlot)}
        >
          Confirm delivery slot
        </button>
      }
    >
      <div className="cal">
        <div className="cal-head">
          <button className="btn-icon" aria-label="Previous month" onClick={() => setMonthDate(new Date(monthDate.getFullYear(), monthDate.getMonth() - 1, 1))}>
            <Icon name="cleft" className="icon icon-sm" />
          </button>
          <b className="small">{monthLabel}</b>
          <button className="btn-icon" aria-label="Next month" onClick={() => setMonthDate(new Date(monthDate.getFullYear(), monthDate.getMonth() + 1, 1))}>
            <Icon name="cright" className="icon icon-sm" />
          </button>
        </div>
        <div className="cal-grid">
          {DOW.map((d, i) => (
            <span className="cal-dow" key={i}>{d}</span>
          ))}
          {days.map((d, i) => {
            if (!d) return <span key={i} />;
            // Past days, and today once the same-day cut-off or last slot has passed.
            const isPast = !isDateAvailable(d, settings, now);
            const isToday = d.getTime() === today.getTime();
            const isOn = pickedDate && d.getTime() === new Date(pickedDate).setHours(0, 0, 0, 0);
            return (
              <button
                key={i}
                className={`cal-day ${isOn ? 'on' : ''} ${isToday ? 'today' : ''}`}
                disabled={isPast}
                onClick={() => {
                  setPickedDate(d);
                  if (pickedSlot && !isSlotAvailable(d, pickedSlot, settings, now)) setPickedSlot(null);
                }}
              >
                {d.getDate()}
              </button>
            );
          })}
        </div>
      </div>

      <div className="field" style={{ marginTop: 20 }}>
        <label>Delivery slot</label>
        <div className="opt-row">
          {slots.map((s) => {
            const unavailable = !!pickedDate && !isSlotAvailable(pickedDate, s, settings, now);
            return (
              <button
                key={s}
                type="button"
                className={`opt ${pickedSlot === s && !unavailable ? 'on' : ''}`}
                disabled={unavailable}
                onClick={() => setPickedSlot(s)}
              >
                {s}
              </button>
            );
          })}
        </div>
      </div>

      {phone && (
        <div className="row gap-3 center" style={{ marginTop: 18, padding: '12px 14px', background: 'var(--c-accent-soft)', borderRadius: 'var(--r-md)' }}>
          <Icon name="phone" className="icon icon-sm" style={{ color: 'var(--c-accent)', flex: 'none' }} />
          <span className="small grow">Need it sooner than these slots?</span>
          <a className="btn btn-primary btn-sm" href={telHref(phone)}>
            Call for instant delivery
          </a>
        </div>
      )}
    </Modal>
  );
}
