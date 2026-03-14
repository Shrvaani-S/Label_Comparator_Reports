import { ExpectedChanges } from './ExpectedChanges';
import { LabelComparison } from './LabelComparison';
import { DiscrepancyDetails } from './DiscrepancyDetails';
import { Legend } from './Legend';

export function FrameC() {
  return (
    <div className="space-y-6">
      <Legend scenario="C" />
      <ExpectedChanges />
      <LabelComparison />
      <DiscrepancyDetails />
    </div>
  );
}