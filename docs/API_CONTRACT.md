# API Contract

REST API the frontend expects when `VITE_USE_MOCK_API=false`. All requests/responses are JSON.
Base URL: `VITE_API_URL` (e.g. `https://api.constantclean.com`).

The zod schemas in [`src/features/booking/schemas.ts`](../src/features/booking/schemas.ts) are the
source of truth — the HTTP services validate every response against them.

## Conventions

- Dates: `YYYY-MM-DD` calendar dates in **America/Los_Angeles**.
- Slot ids: `"08:00"`, `"11:00"`, `"14:00"` (arrival windows 8–11 AM, 11 AM–2 PM, 2–5 PM, LA time).
- Money: whole US dollars (`number`) on bookings; payment intents use cents (Stripe convention).
- Timestamps: ISO 8601 UTC strings.
- Auth: none yet. The client sends `Authorization: Bearer <token>` once
  `setAuthTokenProvider()` is wired (see `src/lib/api/client.ts`).

### Errors

Any non-2xx response:

```json
{ "message": "Human readable message", "code": "SLOT_UNAVAILABLE", "details": {} }
```

| Status | `code` examples                                                              |
| ------ | ---------------------------------------------------------------------------- |
| 404    | `NOT_FOUND`                                                                  |
| 409    | `SLOT_UNAVAILABLE`, `CANCELLATION_WINDOW_CLOSED`, `RESCHEDULE_WINDOW_CLOSED` |
| 422    | `VALIDATION_ERROR`, `UNKNOWN_SERVICE`, `DATE_NOT_BOOKABLE`, `OUT_OF_AREA`    |

`message` is shown to the customer as-is.

---

## GET /api/services

Catalog of vehicles, packages and add-ons.

```json
{
  "vehicles": [
    {
      "id": "sedan",
      "name": "Sedan / Coupe",
      "description": "Compact cars, sedans, 2-door coupes",
      "priceMultiplier": 1.0,
      "iconName": "Car"
    }
  ],
  "packages": [
    {
      "id": "interior-deep-clean",
      "name": "Signature Interior Sanctuary",
      "tagline": "Deep steam extraction, leather conditioning & odor elimination",
      "description": "…",
      "durationMinutes": 150,
      "basePrice": 150,
      "popular": true,
      "category": "interior",
      "features": ["Hot water carpet & upholstery shampoo extraction", "…"]
    }
  ],
  "addOns": [
    {
      "id": "headlight-restoration",
      "name": "Headlight Oxidation Restoration",
      "description": "…",
      "price": 20,
      "durationMinutes": 45,
      "icon": "Sun"
    }
  ]
}
```

`vehicles[].id` ∈ `sedan | suv | truck | exotic`.
`packages[].category` ∈ `exterior | interior | full | ceramic | maintenance`.

## GET /api/availability?date=YYYY-MM-DD

```json
{
  "date": "2026-11-25",
  "slots": [
    {
      "id": "08:00",
      "start": "08:00",
      "end": "11:00",
      "label": "8:00–11:00 AM",
      "period": "Morning",
      "available": true
    },
    {
      "id": "11:00",
      "start": "11:00",
      "end": "14:00",
      "label": "11:00 AM–2:00 PM",
      "period": "Midday",
      "available": false
    },
    {
      "id": "14:00",
      "start": "14:00",
      "end": "17:00",
      "label": "2:00–5:00 PM",
      "period": "Afternoon",
      "available": true
    }
  ]
}
```

All slots are `available: false` for dates outside tomorrow … tomorrow + 13 days (LA).

## POST /api/service-area/check

Request: `{ "zip": "94568" }`

Response:

```json
{ "zip": "94568", "serviceable": true, "city": "Dublin" }
```

Serviced ZIPs: 94568, 94582, 94583, 94566, 94588, 94526, 94506, 94507, 94595, 94596, 94597, 94598.

## POST /api/bookings

Request (`CreateBookingRequest`):

```json
{
  "serviceId": "executive-full-detail",
  "vehicleCategory": "exotic",
  "addonIds": ["headlight-restoration"],
  "date": "2026-11-25",
  "slotId": "11:00",
  "paymentMethod": "apple_pay",
  "isRecurring": false,
  "recurringFrequency": null,
  "customer": {
    "fullName": "Jane Doe",
    "email": "jane@example.com",
    "phone": "(925) 555-0100",
    "serviceType": "mobile",
    "streetAddress": "1 Main St",
    "city": "Dublin",
    "state": "CA",
    "zipCode": "94568",
    "vehicleMake": "Porsche",
    "vehicleModel": "911",
    "vehicleYear": "2024",
    "vehicleColor": "Black",
    "licensePlate": "7XYZ89",
    "specialNotes": ""
  }
}
```

- `paymentMethod` ∈ `apple_pay | venmo | zelle`.
- `recurringFrequency` ∈ `weekly | bi-weekly | monthly | null`; ignored when `isRecurring` is `false`.
- `serviceType` is always `"mobile"`. `streetAddress`, `city` (service-area city), `state` (`CA`) and `zipCode` (service-area ZIP) are required. `state` defaults to `CA` when missing.

Server responsibilities: validate, re-check the slot (409 if taken), compute price
**server-side** (`Math.round(basePrice × vehicleMultiplier) + Σ addOn.price`), store, send the
booking confirmation (email/SMS).

Response `201` (`Booking`):

```json
{
  "id": "CC-M3X9K2ABCD12",
  "createdAt": "2026-11-22T18:00:00.000Z",
  "service": {
    "id": "executive-full-detail",
    "name": "Apex Executive Full Detail",
    "basePrice": 299,
    "durationMinutes": 240,
    "category": "full"
  },
  "vehicleCategory": "exotic",
  "addons": [
    {
      "id": "headlight-restoration",
      "name": "Headlight Oxidation Restoration",
      "price": 20,
      "durationMinutes": 45
    }
  ],
  "customer": { "…": "same as request" },
  "date": "2026-11-25",
  "slotId": "11:00",
  "totalPrice": 513,
  "estimatedDurationMinutes": 285,
  "paymentMethod": "apple_pay",
  "paymentStatus": "pending",
  "status": "confirmed",
  "isRecurring": false,
  "recurringFrequency": null,
  "transactionId": null,
  "cancelledAt": null
}
```

- `paymentStatus` ∈ `pending | paid | failed | refunded` — always `pending` on creation.
- `status` ∈ `confirmed | in_progress | completed | cancelled`.

## GET /api/bookings?email=… | ?phone=…

At least one of `email` / `phone` is required (phone as digits). Returns `Booking[]`, newest first.
(Later: replace with an authenticated `GET /api/me/bookings` or a magic-link/OTP flow.)
The `/account` page derives the profile (name, email, phone, last mobile address) from this list;
with auth, add `GET /api/me` returning the same `customer` shape.

## GET /api/bookings/:id

Returns a `Booking`, or 404.

## POST /api/bookings/:id/cancel

No body. Returns the updated `Booking` (`status: "cancelled"`, `cancelledAt` set).

The **backend enforces the 24-hour rule**: if the appointment start (`date` + `slotId`, LA time) is
less than 24 hours away → `409 CANCELLATION_WINDOW_CLOSED`. Already cancelled / started /
completed → `409`. Payments are **non-refundable** (re-service guarantee instead), so cancelling does
not refund; `paymentStatus` stays as it was.

## POST /api/bookings/:id/reschedule

Request:

```json
{ "date": "2026-11-28", "slotId": "14:00" }
```

Returns the updated `Booking` with the new `date` and `slotId`. The booking keeps its `id`,
`totalPrice`, `paymentStatus`, `paymentMethod`, and `status`.

The **backend enforces**:

- 24-hour rule from the current appointment start (`date` + `slotId`, LA time) → `409 RESCHEDULE_WINDOW_CLOSED`. Already cancelled / started / completed → `409`.
- Target date within the bookable window → `422 DATE_NOT_BOOKABLE`.
- Target slot available (excluding this booking's current slot) → `409 SLOT_UNAVAILABLE`.

## POST /api/payments/intent

Only for `apple_pay`. Venmo / Zelle bookings stay `paymentStatus: "pending"` until
staff mark them paid in the admin panel.

Request:

```json
{ "bookingId": "CC-M3X9K2ABCD12", "method": "apple_pay" }
```

Response:

```json
{
  "id": "pi_3Q…",
  "bookingId": "CC-M3X9K2ABCD12",
  "amount": 51300,
  "currency": "usd",
  "status": "requires_payment_method",
  "clientSecret": "pi_3Q…_secret_…"
}
```

`status` ∈ `requires_payment_method | requires_confirmation | processing | succeeded`.
The amount comes from the stored booking, never from the client. The browser confirms the
`clientSecret` with Stripe.js (Express Checkout / Payment Request button for Apple Pay); a Stripe
webhook (`payment_intent.succeeded`) sets the booking to `paymentStatus: "paid"` and
`transactionId`.

---

## Authentication (passwordless)

The client stores the returned `token` and sends `Authorization: Bearer <token>` on every request.
`GET /api/bookings?email=` must only return bookings for the signed-in customer once auth is on.

### POST /api/auth/code

Request: `{ "email": "jane@example.com" }` or `{ "phone": "9255550100" }`

Response: `{ "sentTo": "j***@example.com" }` — send a 6-digit code (email or SMS), valid 10 minutes.

### POST /api/auth/verify

Request: `{ "email": "jane@example.com", "code": "482913" }`

Response: `{ "token": "…", "email": "jane@example.com" }` — `401 INVALID_CODE`, `410 CODE_EXPIRED`.

### POST /api/auth/google

Request: `{ "credential": "<Google ID token>" }` from Google Identity Services
(`VITE_GOOGLE_CLIENT_ID`). Verify the token with Google (audience = client ID), then respond like
`/api/auth/verify`.

## Account (requires auth)

### GET /api/me/settings · PUT /api/me/settings

```json
{ "smsReminders": true, "emailUpdates": true }
```

`GET` returns `null` until saved once.

### GET /api/me/profile · PUT /api/me/profile · DELETE /api/me/profile

Saved customer profile — pre-fills the booking form. Guests keep it on the device only
(localStorage `cc_profile_v1`); signed-in customers also sync it here.

```json
{
  "fullName": "Jane Doe",
  "email": "jane@example.com",
  "phone": "(925) 555-0100",
  "streetAddress": "7000 Village Pkwy",
  "city": "Dublin",
  "state": "CA",
  "zipCode": "94568"
}
```

`GET` returns `null` if none. `email` may be `""`. Address fields are all empty, or a full
service-area address (same rules as bookings → `422 OUT_OF_AREA`). `DELETE` → `204`.

### GET /api/me/events · POST /api/me/events · DELETE /api/me/events/:id

Personal calendar entries ("Add Manual Event"). They do **not** reserve a slot.

```json
{
  "id": "EV-…",
  "title": "Pick up car",
  "date": "2026-11-24",
  "startTime": "09:30",
  "endTime": "10:30",
  "vehicle": "2024 Porsche 911",
  "location": "",
  "notes": "",
  "createdAt": "2026-11-22T18:00:00.000Z"
}
```

`POST` takes the same fields without `id` / `createdAt`; `endTime` must be after `startTime`.

Calendar sync needs no endpoint: the browser builds "Add to Google Calendar" links and `.ics`
files (`src/lib/calendarExport.ts`).

## Google Maps key

Address autocomplete runs in the browser with `VITE_GOOGLE_MAPS_API_KEY` (Maps JavaScript API +
Places API (New)). No backend endpoint is involved. Restrict the key to the site domain and
`localhost:5173` (HTTP referrers); the ZIP is always re-checked with `POST /api/service-area/check`
and on booking creation.
