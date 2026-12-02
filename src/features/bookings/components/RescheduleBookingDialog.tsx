import { useEffect, useMemo, useState } from 'react';
import { AlertCircle, CalendarClock } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Spinner } from '@/components/ui/Spinner';
import { TIME_SLOTS } from '@/config/site';
import { SELECT_CARD } from '@/features/booking/components/selectableStyles';
import { useAvailability } from '@/features/booking/hooks/useAvailability';
import { formatDateString, getBookableDates } from '@/lib/dates';
import { formatCurrency, formatSlotLabel } from '@/lib/format';
import type { Booking } from '@/types';

interface RescheduleBookingDialogProps {
  booking: Booking | null;
  isPending: boolean;
  error: string | null;
  onConfirm: (date: string, slotId: string) => void;
  onClose: () => void;
}

function RescheduleForm({
  booking,
  isPending,
  error,
  onConfirm,
  onClose,
}: {
  booking: Booking;
  isPending: boolean;
  error: string | null;
  onConfirm: (date: string, slotId: string) => void;
  onClose: () => void;
}) {
  const dates = useMemo(() => getBookableDates(), []);
  const initialDate = dates.some((d) => d.iso === booking.date) ? booking.date : dates[0].iso;
  const [date, setDate] = useState(initialDate);
  const [slotId, setSlotId] = useState<string | null>(null);
  const { data: slots, isFetching } = useAvailability(date);

  useEffect(() => {
    if (!slots) return;
    const current = slots.find((s) => s.id === slotId);
    if (!current || !current.available) setSlotId(slots.find((s) => s.available)?.id ?? null);
  }, [slots, slotId]);

  const displaySlots = slots ?? TIME_SLOTS.map((s) => ({ ...s, available: false }));
  const noneAvailable = !!slots && slots.every((s) => !s.available);

  return (
    <div className="space-y-5">
      <div className="pr-12">
        <div className="flex items-center gap-2 text-brand text-xs font-bold uppercase tracking-wider">
          <CalendarClock className="w-4 h-4" />
          <span>Reschedule Appointment</span>
        </div>
        <h3 id="reschedule-title" className="text-xl font-extrabold text-white mt-1">
          Pick a new date & arrival window
        </h3>
        <p className="text-xs text-zinc-400 mt-1">
          Current: {booking.service.name} • {formatDateString(booking.date)} @{' '}
          {formatSlotLabel(booking.slotId)}
        </p>
      </div>

      <div className="space-y-2">
        <span className="text-xs font-semibold text-zinc-300 block">Select New Date:</span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 max-h-52 overflow-y-auto pr-1">
          {dates.map((item) => (
            <button
              key={item.iso}
              type="button"
              aria-pressed={date === item.iso}
              onClick={() => {
                setDate(item.iso);
                setSlotId(null);
              }}
              className={`${SELECT_CARD} shadow-none! p-2.5 text-center cursor-pointer`}
            >
              <span className="block text-[10px] uppercase tracking-wider text-card-muted">
                {item.dayName}
              </span>
              <span className="block text-xs font-extrabold mt-0.5">{item.monthDay}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <span className="text-xs font-semibold text-zinc-300 block">Select Available Window:</span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5" aria-busy={isFetching}>
          {displaySlots.map((slot) => {
            const isCurrent = date === booking.date && slot.id === booking.slotId;
            const isSelected = slotId === slot.id && slot.available;
            return (
              <button
                key={slot.id}
                type="button"
                aria-pressed={isSelected}
                disabled={!slot.available}
                onClick={() => setSlotId(slot.id)}
                className={`${SELECT_CARD} shadow-none! p-3 text-center cursor-pointer`}
              >
                <span className="block text-xs font-extrabold">{slot.label}</span>
                <span className="block text-[10px] text-card-muted mt-0.5">
                  {isCurrent ? 'Current' : slots && !slot.available ? 'Unavailable' : slot.period}
                </span>
              </button>
            );
          })}
        </div>
        {noneAvailable && (
          <p className="text-xs text-zinc-400">
            No open slots on this day — please pick another date.
          </p>
        )}
      </div>

      <p className="text-[11px] text-zinc-400 leading-relaxed">
        Your booking ID (<span className="font-mono text-zinc-200">{booking.id}</span>), total (
        {formatCurrency(booking.totalPrice)}) and payment status stay the same.
      </p>

      {error && (
        <div
          role="alert"
          className="p-3 rounded-xl bg-rose-950/80 border border-rose-800 text-rose-300 text-xs flex items-center space-x-2"
        >
          <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-2">
        <Button
          variant="secondary"
          onClick={onClose}
          disabled={isPending}
          className="flex-1 py-3 rounded-xl font-semibold text-xs transition-all"
        >
          Keep Current Time
        </Button>
        <Button
          variant="primary"
          onClick={() => slotId && onConfirm(date, slotId)}
          disabled={isPending || !slotId}
          className="flex-1 py-3 rounded-xl text-xs transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
        >
          {isPending && <Spinner className="w-4 h-4 text-ink" />}
          <span>Confirm Reschedule</span>
        </Button>
      </div>
    </div>
  );
}

export function RescheduleBookingDialog({
  booking,
  isPending,
  error,
  onConfirm,
  onClose,
}: RescheduleBookingDialogProps) {
  return (
    <Modal
      open={!!booking}
      onClose={() => !isPending && onClose()}
      labelledBy="reschedule-title"
      className="max-w-xl"
    >
      {booking && (
        <RescheduleForm
          key={booking.id}
          booking={booking}
          isPending={isPending}
          error={error}
          onConfirm={onConfirm}
          onClose={onClose}
        />
      )}
    </Modal>
  );
}
