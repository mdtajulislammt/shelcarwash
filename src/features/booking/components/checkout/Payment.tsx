import { CheckCircle2, Info } from 'lucide-react';
import { SELECT_CARD } from '../selectableStyles';
import type { PaymentMethod } from '@/types';
import { ManualPaymentInstructions } from './ManualPaymentInstructions';
import { PAYMENT_METHOD_OPTIONS, getPaymentMethodOption } from './paymentMethods';

interface PaymentProps {
  method: PaymentMethod;
  onChange: (method: PaymentMethod) => void;
  amount: number;
}

/** Payment method picker: Apple Pay (instant), Venmo or Zelle (manual). Every booking is prepaid. */
export function Payment({ method, onChange, amount }: PaymentProps) {
  const active = getPaymentMethodOption(method);

  return (
    <div className="space-y-3">
      <span className="text-xs font-bold uppercase tracking-wider text-zinc-400 block">
        Select Payment Method:
      </span>

      <div className="space-y-2.5" role="radiogroup" aria-label="Payment method">
        {PAYMENT_METHOD_OPTIONS.map((opt) => {
          const Icon = opt.icon;
          const isSelected = method === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onChange(opt.id)}
              className={`${SELECT_CARD} w-full text-left p-3.5 cursor-pointer flex items-center justify-between`}
            >
              <div className="flex items-center space-x-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-card-chip text-card-chip-fg flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-bold text-card-fg block truncate">{opt.title}</span>
                  <span className="text-[11px] text-card-muted block mt-0.5">{opt.subtitle}</span>
                  {opt.note && (
                    <span className="text-[10px] text-card-muted block mt-0.5">{opt.note}</span>
                  )}
                </div>
              </div>
              {isSelected && <CheckCircle2 className="w-4 h-4 text-ink shrink-0 ml-2" />}
            </button>
          );
        })}
      </div>

      <div className="p-3 rounded-xl bg-page border border-zinc-800">
        {active.kind === 'manual' ? (
          <ManualPaymentInstructions option={active} amount={amount} />
        ) : (
          <div className="text-[11px] text-zinc-300 flex items-start space-x-2">
            <Info className="w-4 h-4 text-brand shrink-0 mt-0.5" />
            <p>
              Demo checkout for now — nothing is charged. Apple Pay through Stripe is switched on in
              the backend phase.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
