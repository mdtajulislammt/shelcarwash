import { CANCELLATION_POLICY } from '@/config/site';
import { hoursUntil } from '@/lib/dates';
import type { Booking } from '@/types';

export interface BookingChangeEligibility {
  allowed: boolean;
  reason: string | null;
}

export type CancelEligibility = BookingChangeEligibility;

function getChangeEligibility(
  booking: Pick<Booking, 'date' | 'slotId' | 'status'>,
  actionLabel: 'cancellation' | 'rescheduling',
  now: Date = new Date(),
): BookingChangeEligibility {
  if (booking.status === 'cancelled') return { allowed: false, reason: 'Already cancelled' };
  if (booking.status === 'completed' || booking.status === 'in_progress') {
    return { allowed: false, reason: 'Service already started' };
  }
  if (hoursUntil(booking.date, booking.slotId, now) < CANCELLATION_POLICY.noticeHours) {
    return {
      allowed: false,
      reason: `Online ${actionLabel} closes ${CANCELLATION_POLICY.noticeHours} hours before your appointment`,
    };
  }
  return { allowed: true, reason: null };
}

/**
 * Cancellation is allowed until 24h before the appointment start (LA time).
 * The backend enforces the same rule; this is for UI state only.
 */
export function getCancelEligibility(
  booking: Pick<Booking, 'date' | 'slotId' | 'status'>,
  now: Date = new Date(),
): BookingChangeEligibility {
  return getChangeEligibility(booking, 'cancellation', now);
}

/**
 * Rescheduling follows the same 24h window before the appointment start (LA time).
 */
export function getRescheduleEligibility(
  booking: Pick<Booking, 'date' | 'slotId' | 'status'>,
  now: Date = new Date(),
): BookingChangeEligibility {
  return getChangeEligibility(booking, 'rescheduling', now);
}
