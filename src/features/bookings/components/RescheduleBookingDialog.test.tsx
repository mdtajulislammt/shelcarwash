import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { TIME_SLOTS } from '@/config/site';
import { getBookableDates } from '@/lib/dates';
import { availabilityService } from '@/services';
import type { Booking } from '@/types';
import { RescheduleBookingDialog } from './RescheduleBookingDialog';

const firstDate = getBookableDates()[0].iso;

const sampleBooking: Booking = {
  id: 'CC-TEST123',
  createdAt: '2026-11-22T18:00:00.000Z',
  service: {
    id: 'executive-full-detail',
    name: 'Apex Executive Full Detail',
    basePrice: 299,
    durationMinutes: 240,
    category: 'full',
  },
  vehicleCategory: 'sedan',
  addons: [],
  customer: {
    fullName: 'Jane Doe',
    email: 'jane@example.com',
    phone: '(925) 555-0100',
    serviceType: 'mobile',
    streetAddress: '1 Main St',
    city: 'Dublin',
    state: 'CA',
    zipCode: '94568',
    vehicleMake: 'Porsche',
    vehicleModel: '911',
    vehicleYear: '2024',
    vehicleColor: 'Black',
    licensePlate: '7XYZ89',
  },
  date: firstDate,
  slotId: '08:00',
  totalPrice: 299,
  estimatedDurationMinutes: 240,
  paymentMethod: 'apple_pay',
  paymentStatus: 'paid',
  status: 'confirmed',
  isRecurring: false,
  recurringFrequency: null,
  transactionId: 'pi_mock_1',
  cancelledAt: null,
};

describe('RescheduleBookingDialog', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('shows available windows, marks the current slot disabled, and submits the chosen slot', async () => {
    vi.spyOn(availabilityService, 'getAvailability').mockResolvedValue(
      TIME_SLOTS.map((s) => ({ ...s, available: s.id !== '08:00' })),
    );
    const onConfirm = vi.fn();
    const user = userEvent.setup();
    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });

    render(
      <QueryClientProvider client={client}>
        <RescheduleBookingDialog
          booking={sampleBooking}
          isPending={false}
          error={null}
          onConfirm={onConfirm}
          onClose={vi.fn()}
        />
      </QueryClientProvider>,
    );

    const currentBtn = await screen.findByRole('button', { name: /8:00–11:00 AM\s*Current/ });
    expect(currentBtn).toBeDisabled();

    const afternoonBtn = screen.getByRole('button', { name: /2:00–5:00 PM\s*Afternoon/ });
    await user.click(afternoonBtn);
    await user.click(screen.getByRole('button', { name: /Confirm Reschedule/i }));

    expect(onConfirm).toHaveBeenCalledWith(firstDate, '14:00');
  });
});
