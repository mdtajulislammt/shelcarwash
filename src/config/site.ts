import type { TimeSlot } from '@/types';

/**
 * Business configuration. Values in [BRACKETS] are placeholders the client
 * still has to provide.
 */
export const SITE = {
  name: 'Constant Clean',
  legalName: 'Constant Clean LLC',
  longName: 'Constant Clean Mobile Auto Detailing',
  phone: '(925) 404-4304',
  website: 'constantclean.org',
  email: 'ythomas@constantclean.org',
  timeZone: 'America/Los_Angeles',
} as const;

/** Returns the configured business email, or null while still set to the placeholder. */
export function getBusinessEmail(email: string = SITE.email): string | null {
  const trimmed = email.trim();
  return trimmed && trimmed !== '[BUSINESS_EMAIL]' ? trimmed : null;
}

/** ZIP → city for every ZIP code we service. */
export const SERVICE_AREA_ZIPS: Readonly<Record<string, ServiceAreaCity>> = {
  '94568': 'Dublin',
  '94582': 'San Ramon',
  '94583': 'San Ramon',
  '94566': 'Pleasanton',
  '94588': 'Pleasanton',
  '94526': 'Danville',
  '94506': 'Danville',
  '94507': 'Alamo',
  '94595': 'Walnut Creek',
  '94596': 'Walnut Creek',
  '94597': 'Walnut Creek',
  '94598': 'Walnut Creek',
};

export const SERVICE_AREA_CITIES = [
  'Dublin',
  'San Ramon',
  'Pleasanton',
  'Danville',
  'Alamo',
  'Walnut Creek',
] as const;
export type ServiceAreaCity = (typeof SERVICE_AREA_CITIES)[number];

export const SERVICE_AREA_ERROR =
  "Sorry, we don't service this ZIP code yet. We serve Dublin, San Ramon, Pleasanton, Danville, Alamo & Walnut Creek.";

/** Three fixed arrival windows, 7 days a week (America/Los_Angeles). */
export const TIME_SLOTS: readonly TimeSlot[] = [
  { id: '08:00', start: '08:00', end: '11:00', label: '8:00–11:00 AM', period: 'Morning' },
  { id: '11:00', start: '11:00', end: '14:00', label: '11:00 AM–2:00 PM', period: 'Midday' },
  { id: '14:00', start: '14:00', end: '17:00', label: '2:00–5:00 PM', period: 'Afternoon' },
];

/** Number of bookable days, starting tomorrow (LA time). */
export const BOOKING_WINDOW_DAYS = 14;

/** Hours before the appointment start (LA time) until which customers can cancel or reschedule. */
const CHANGE_NOTICE_HOURS = 24;

/** Refund rule — the only place to edit it; every policy text below reuses it. */
const REFUND_TEXT =
  "Payments are non-refundable — if you're not satisfied, we'll come back and re-service your vehicle at no charge.";

export const CANCELLATION_POLICY = {
  noticeHours: CHANGE_NOTICE_HOURS,
  refund: REFUND_TEXT,
  text: `You can cancel or reschedule up to ${CHANGE_NOTICE_HOURS} hours before your appointment. ${REFUND_TEXT}`,
  short: `Prepaid • Cancel or reschedule up to ${CHANGE_NOTICE_HOURS} hours before • Re-service guarantee`,
} as const;

/** Shown near add-ons, at review and on the Terms page. */
export const CONDITION_NOTE =
  'Heavy pet hair or soiling may add an additional cost. This will always be quoted before we start the job.';

/** Shown on the Terms page under Disclaimer. */
export const VEHICLE_DISCLAIMER =
  "Liability for Vehicle Electrical and Mechanical Issues: Our car wash uses a water pressure system which may, in rare cases, interact with pre-existing or unknown issues in a vehicle's electrical or mechanical systems. We are not responsible for any issues that may arise, including but not limited to the vehicle not starting, if such problems are a result of pre-existing conditions, manufacturer defects, or vulnerabilities to water exposure.";

/** Where customers send Zelle / Venmo payments (booking ID as the memo). */
export const PAYMENT_HANDLES = {
  zelle: { handle: '925 404-4304', recipient: 'Constantcleanllc' },
  venmo: { handle: '@Eula-Thomas-9', recipient: null },
} as const;
