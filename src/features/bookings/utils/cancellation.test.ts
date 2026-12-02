import { describe, expect, it } from 'vitest';
import { getCancelEligibility, getRescheduleEligibility } from './cancellation';

// 2026-12-01 08:00 in LA (PST) = 2026-12-01T16:00:00Z
const booking = { date: '2026-12-01', slotId: '08:00', status: 'confirmed' as const };

describe('24h cancellation & reschedule rule (LA time)', () => {
  it('allows cancelling and rescheduling exactly 24h before', () => {
    const exact24h = new Date('2026-11-30T16:00:00Z');
    expect(getCancelEligibility(booking, exact24h).allowed).toBe(true);
    expect(getRescheduleEligibility(booking, exact24h).allowed).toBe(true);
  });

  it('blocks cancelling and rescheduling within 24h', () => {
    const inside24h = new Date('2026-11-30T16:01:00Z');
    const c = getCancelEligibility(booking, inside24h);
    expect(c.allowed).toBe(false);
    expect(c.reason).toMatch(/24 hours/);

    const r = getRescheduleEligibility(booking, inside24h);
    expect(r.allowed).toBe(false);
    expect(r.reason).toMatch(/24 hours/);
  });

  it('blocks cancelled, in-progress and completed bookings', () => {
    const early = new Date('2026-11-20T00:00:00Z');
    for (const status of ['cancelled', 'completed', 'in_progress'] as const) {
      expect(getCancelEligibility({ ...booking, status }, early).allowed).toBe(false);
      expect(getRescheduleEligibility({ ...booking, status }, early).allowed).toBe(false);
    }
  });
});
