import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useLookupStore } from '@/features/bookings/store/lookupStore';
import { profileFromCustomer } from '@/features/profile/utils';
import { queryKeys } from '@/lib/api/queryKeys';
import { bookingService, paymentService, profileService } from '@/services';
import type { Booking, CreateBookingRequest } from '@/types';

/**
 * Creates the booking, then — for Apple Pay — creates a payment intent.
 * Demo: the mock intent succeeds instantly.
 * Venmo / Zelle bookings stay `paymentStatus: "pending"` until staff confirm the transfer.
 * Afterwards the contact details are saved as the customer profile for the next booking.
 */
export function useCreateBooking() {
  const queryClient = useQueryClient();
  const remember = useLookupStore((s) => s.setLookup);

  const saveProfileFrom = async (booking: Booking) => {
    try {
      await profileService.save(profileFromCustomer(booking.customer));
    } catch {
      // Non-fatal: the booking is done; the profile just isn't pre-filled next time.
    } finally {
      void queryClient.invalidateQueries({ queryKey: queryKeys.profileAll });
    }
  };

  return useMutation({
    mutationFn: async (request: CreateBookingRequest): Promise<Booking> => {
      const booking = await bookingService.create(request);
      if (request.paymentMethod === 'apple_pay') {
        // TODO(stripe): Apple Pay via Stripe Express Checkout / Payment Request. Load Stripe.js
        // with env.stripePublishableKey, show the Apple Pay sheet for the intent amount and
        // confirm its clientSecret; the backend marks the booking paid from the Stripe webhook.
        await paymentService.createIntent({ bookingId: booking.id, method: 'apple_pay' });
        return bookingService.getById(booking.id);
      }
      return booking;
    },
    onSuccess: (booking) => {
      remember({ email: booking.customer.email, phone: booking.customer.phone });
      void saveProfileFrom(booking);
      void queryClient.invalidateQueries({ queryKey: queryKeys.bookingsAll });
      void queryClient.invalidateQueries({ queryKey: queryKeys.availabilityAll });
    },
    onError: () => {
      // A slot may have been taken meanwhile — refresh availability.
      void queryClient.invalidateQueries({ queryKey: queryKeys.availabilityAll });
    },
  });
}
