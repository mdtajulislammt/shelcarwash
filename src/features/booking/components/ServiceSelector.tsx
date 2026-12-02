import { AddOns } from './AddOns';
import { BookingSummaryBar } from './BookingSummaryBar';
import { PackageSelector } from './PackageSelector';
import { Recurring } from './Recurring';
import { VehicleSelector } from './VehicleSelector';

/**
 * Steps 1–3 of the booking flow (vehicle, package, add-ons + recurring) with a non-overlapping
 * side-column summary on desktop and a slim sticky bottom bar on mobile/tablet.
 */
export function ServiceSelector({ onContinue }: { onContinue: () => void }) {
  return (
    <div
      id="services-section"
      className="py-8 pb-24 lg:pb-8 lg:grid lg:grid-cols-[minmax(0,1fr)_16rem] xl:grid-cols-[minmax(0,1fr)_17.5rem] lg:gap-6 xl:gap-8 lg:items-start"
    >
      <div className="min-w-0 space-y-12">
        <VehicleSelector />
        <PackageSelector />
        <AddOns />
        <Recurring />
      </div>
      <BookingSummaryBar onContinue={onContinue} />
    </div>
  );
}
