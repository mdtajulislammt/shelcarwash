import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { formatCurrency } from '@/lib/format';
import { useBookingSelection } from '../hooks/useBookingSelection';

/**
 * Compact "Total Price Estimate" summary:
 * - Mobile / tablet (< lg): slim sticky bar above the bottom dock (price + Continue).
 * - Desktop (lg+): narrow sticky card in the right side column that never overlaps content.
 */
export function BookingSummaryBar({ onContinue }: { onContinue: () => void }) {
  const {
    selectedPackage,
    selectedAddOns,
    vehicle,
    isRecurring,
    frequencyLabel,
    totalPrice,
    totalDuration,
  } = useBookingSelection();

  return (
    <aside
      aria-label="Booking summary"
      className="sticky bottom-20 z-30 mt-6 mx-auto max-w-md lg:max-w-none lg:mx-0 lg:mt-0 lg:top-24 lg:bottom-auto p-3 lg:p-4 rounded-card bg-card/95 backdrop-blur-md border border-card-border shadow-card-sm lg:shadow-card flex items-center justify-between gap-3 lg:flex-col lg:items-stretch lg:gap-3"
    >
      <div className="min-w-0">
        <span className="block text-[10px] lg:text-xs font-semibold text-muted leading-tight">
          Total Price Estimate
        </span>
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 mt-0.5">
          <span
            data-testid="summary-total"
            aria-live="polite"
            className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-none"
          >
            {formatCurrency(totalPrice)}
          </span>
          <span className="text-[11px] text-muted whitespace-nowrap">~{totalDuration} mins</span>
          {isRecurring && (
            <span className="text-[10px] px-1.5 py-0.5 rounded font-bold bg-brand text-ink whitespace-nowrap">
              {frequencyLabel}
            </span>
          )}
        </div>
        <p
          data-testid="summary-details"
          className="hidden lg:block text-xs text-muted mt-2 leading-snug"
        >
          {selectedPackage.name} • {vehicle.toUpperCase()} • {selectedAddOns.length} Add-ons
          {isRecurring ? ` • Recurring (${frequencyLabel})` : ''}
        </p>
      </div>

      <Button
        onClick={onContinue}
        aria-label="Schedule Appointment"
        className="shrink-0 lg:w-full px-3.5 sm:px-4 py-2.5 min-h-10 lg:min-h-11 rounded-xl text-xs sm:text-sm shadow-md shadow-brand/20 transition-all flex items-center justify-center gap-1.5 active:scale-95"
      >
        <span className="sm:hidden">Continue</span>
        <span className="hidden sm:inline">Schedule Appointment</span>
        <ArrowRight className="w-3.5 h-3.5 text-ink shrink-0" />
      </Button>
    </aside>
  );
}
