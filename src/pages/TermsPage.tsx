import { BusinessContact, LegalPage } from '@/components/layout/LegalPage';
import {
  CANCELLATION_POLICY,
  CONDITION_NOTE,
  PAYMENT_HANDLES,
  SERVICE_AREA_CITIES,
  SITE,
  VEHICLE_DISCLAIMER,
} from '@/config/site';

const DISCLAIMER_SPLIT = VEHICLE_DISCLAIMER.indexOf(': ');
const DISCLAIMER_TITLE = VEHICLE_DISCLAIMER.slice(0, DISCLAIMER_SPLIT);
const DISCLAIMER_BODY = VEHICLE_DISCLAIMER.slice(DISCLAIMER_SPLIT + 2);

export function TermsPage() {
  return (
    <LegalPage eyebrow="Legal" title="Terms of Service" updated="December 2026">
      <section>
        <h2>Bookings & service area</h2>
        <p>
          {SITE.legalName} provides mobile auto detailing in {SERVICE_AREA_CITIES.join(', ')}.
          Appointments are booked in arrival windows (8:00–11:00 AM, 11:00 AM–2:00 PM, 2:00–5:00 PM,
          Pacific Time), seven days a week.
        </p>
      </section>
      <section>
        <h2>Prepayment</h2>
        <p>
          Every service is prepaid. Apple Pay bookings are confirmed immediately. Venmo and Zelle
          bookings are held as <strong>Pending payment</strong> until we receive the transfer —
          Venmo <strong>{PAYMENT_HANDLES.venmo.handle}</strong>, Zelle{' '}
          <strong>{PAYMENT_HANDLES.zelle.handle}</strong> ({PAYMENT_HANDLES.zelle.recipient}), with
          your booking ID as the memo.
        </p>
      </section>
      <section>
        <h2>Cancellation, rescheduling & satisfaction</h2>
        <p>
          You can cancel or reschedule online from My Bookings up to{' '}
          {CANCELLATION_POLICY.noticeHours} hours before your appointment start time (Pacific Time).
          A rescheduled booking keeps its booking ID, price and payment.{' '}
          {CANCELLATION_POLICY.refund}
        </p>
      </section>
      <section>
        <h2>Pricing</h2>
        <p>
          Package prices adjust by vehicle category. Add-ons are priced individually.{' '}
          {CONDITION_NOTE}
        </p>
      </section>
      <section>
        <h2>Access & vehicle condition</h2>
        <p>
          Please provide access to the vehicle and a safe place to work at the service address. We
          are not responsible for pre-existing damage or personal items left in the vehicle.
        </p>
      </section>
      <section>
        <h2>Disclaimer</h2>
        <p>
          <strong>{DISCLAIMER_TITLE}</strong>: {DISCLAIMER_BODY}
        </p>
      </section>
      <section>
        <h2>Contact</h2>
        <p>
          Questions? Reach us at <BusinessContact />.
        </p>
      </section>
    </LegalPage>
  );
}
