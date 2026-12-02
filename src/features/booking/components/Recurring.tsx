import { RefreshCw } from 'lucide-react';
import { useBookingStore } from '../store/bookingStore';
import { FREQUENCY_OPTIONS, useBookingSelection } from '../hooks/useBookingSelection';
import { SELECT_CARD } from './selectableStyles';

/** "Recurring Cleanings" switch + Weekly / Bi-Weekly / Monthly selector. */
export function Recurring() {
  const { isRecurring, recurringFrequency, frequencyLabel } = useBookingSelection();
  const toggleRecurring = useBookingStore((s) => s.toggleRecurring);
  const setRecurringFrequency = useBookingStore((s) => s.setRecurringFrequency);

  return (
    <section
      aria-label="Recurring cleanings"
      className="p-4 sm:p-5 rounded-card border border-zinc-800 bg-surface-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
    >
      <div className="flex items-center justify-between sm:justify-start gap-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-brand text-ink shrink-0">
            <RefreshCw
              className={`w-4 h-4 transition-transform duration-500 ${
                isRecurring ? 'rotate-180' : ''
              }`}
            />
          </div>
          <div className="text-left">
            <span id="recurring-label" className="text-sm font-extrabold text-white block">
              Recurring Cleanings
            </span>
            <span
              className={`text-xs font-semibold block leading-tight ${isRecurring ? 'text-brand' : 'text-zinc-300'}`}
            >
              {isRecurring ? `${frequencyLabel} schedule ON` : 'Optional — or keep as one-time'}
            </span>
          </div>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={isRecurring}
          aria-labelledby="recurring-label"
          onClick={toggleRecurring}
          className={`relative after:absolute after:content-[''] after:-inset-2 inline-flex h-7 w-12 shrink-0 items-center rounded-full p-0.5 transition-colors cursor-pointer ${
            isRecurring ? 'bg-brand' : 'bg-zinc-600'
          }`}
        >
          <span
            className={`pointer-events-none h-6 w-6 rounded-full shadow-md transition-transform duration-300 ${
              isRecurring ? 'translate-x-5 bg-ink' : 'translate-x-0 bg-white'
            }`}
          />
        </button>
      </div>

      <div
        className="grid grid-cols-3 gap-2 sm:w-72 shrink-0"
        role="group"
        aria-label="Cleaning frequency"
      >
        {FREQUENCY_OPTIONS.map((opt) => (
          <button
            key={opt.id}
            type="button"
            aria-pressed={isRecurring && recurringFrequency === opt.id}
            onClick={() => setRecurringFrequency(opt.id)}
            className={`${SELECT_CARD} shadow-none! min-h-10 px-2.5 py-2 text-xs font-bold whitespace-nowrap cursor-pointer`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </section>
  );
}
