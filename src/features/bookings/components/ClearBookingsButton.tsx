import { useState } from 'react';
import { useBookings } from '../hooks/useBookings';
import { useTranslations } from '../../../shared/i18n';

export function ClearBookingsButton() {
  const t = useTranslations();
  const { clearBookings, bookings } = useBookings();
  const [showConfirm, setShowConfirm] = useState(false);

  if (bookings.length === 0) {
    return null;
  }

  const handleClear = () => {
    clearBookings();
    setShowConfirm(false);
  };

  if (showConfirm) {
    return (
      <div className="clear-bookings-confirm">
        <span>{t.clearBookingsConfirm}</span>
        <button onClick={handleClear} className="clear-bookings-btn clear-bookings-btn--confirm">
          {t.confirm}
        </button>
        <button onClick={() => setShowConfirm(false)} className="clear-bookings-btn clear-bookings-btn--cancel">
          {t.cancel}
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => setShowConfirm(true)}
      className="clear-bookings-btn"
      aria-label={t.clearBookings}
    >
      {t.clearBookings}
    </button>
  );
}
