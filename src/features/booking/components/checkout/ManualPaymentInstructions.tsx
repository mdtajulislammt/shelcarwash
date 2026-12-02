import { Info } from 'lucide-react';
import { cn } from '@/components/ui/cn';
import { formatCurrency } from '@/lib/format';
import type { PaymentMethodOption } from './paymentMethods';

interface ManualPaymentInstructionsProps {
  option: PaymentMethodOption;
  amount: number;
  /** Known after the booking is created; before that the customer is told where to find it. */
  bookingId?: string;
  className?: string;
}

/** "Send $X via Zelle to … with memo CC-…" for Venmo / Zelle bookings. */
export function ManualPaymentInstructions({
  option,
  amount,
  bookingId,
  className,
}: ManualPaymentInstructionsProps) {
  if (option.kind !== 'manual' || !option.handle) return null;
  return (
    <div
      data-testid="manual-payment-instructions"
      className={cn('text-[11px] text-zinc-300 flex items-start space-x-2', className)}
    >
      <Info className="w-4 h-4 text-brand shrink-0 mt-0.5" />
      <p>
        Send <strong className="text-white">{formatCurrency(amount)}</strong> via {option.title} to{' '}
        <strong className="text-brand font-mono">{option.handle}</strong>
        {option.recipient && (
          <>
            {' '}
            (name: <strong className="text-white">{option.recipient}</strong>)
          </>
        )}{' '}
        {bookingId ? (
          <>
            with memo <strong className="font-mono text-white">{bookingId}</strong>.
          </>
        ) : (
          <>with your booking ID as the memo (shown after you confirm).</>
        )}{' '}
        Your booking shows <strong className="text-white">Pending payment</strong> until we confirm
        it.
      </p>
    </div>
  );
}
