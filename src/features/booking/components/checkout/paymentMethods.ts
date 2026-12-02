import { Apple, Banknote, Send, type LucideIcon } from 'lucide-react';
import { PAYMENT_HANDLES } from '@/config/site';
import type { PaymentMethod } from '@/types';

export interface PaymentMethodOption {
  id: PaymentMethod;
  title: string;
  subtitle: string;
  icon: LucideIcon;
  /** Instant (Stripe) vs manual transfer confirmed by staff. */
  kind: 'instant' | 'manual';
  /** Where to send a manual payment. */
  handle?: string;
  /** Account name shown next to the handle (Zelle). */
  recipient?: string | null;
  note?: string;
}

export const PAYMENT_METHOD_OPTIONS: PaymentMethodOption[] = [
  {
    id: 'apple_pay',
    title: 'Apple Pay',
    subtitle: 'Pay now • Instant confirmation',
    icon: Apple,
    kind: 'instant',
    note: 'Works on iPhone, iPad and Mac (Safari).',
  },
  {
    id: 'venmo',
    title: 'Venmo',
    subtitle: `Send to ${PAYMENT_HANDLES.venmo.handle} • Confirmed by our team`,
    icon: Send,
    kind: 'manual',
    handle: PAYMENT_HANDLES.venmo.handle,
    recipient: PAYMENT_HANDLES.venmo.recipient,
  },
  {
    id: 'zelle',
    title: 'Zelle',
    subtitle: `Send to ${PAYMENT_HANDLES.zelle.handle} • Confirmed by our team`,
    icon: Banknote,
    kind: 'manual',
    handle: PAYMENT_HANDLES.zelle.handle,
    recipient: PAYMENT_HANDLES.zelle.recipient,
  },
];

export function getPaymentMethodOption(id: PaymentMethod): PaymentMethodOption {
  return PAYMENT_METHOD_OPTIONS.find((m) => m.id === id) ?? PAYMENT_METHOD_OPTIONS[0];
}
