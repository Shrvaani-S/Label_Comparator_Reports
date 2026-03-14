import { ExpectedChanges } from './ExpectedChanges';
import { Legend } from './Legend';
import { LabelComparison } from './LabelComparison';
import { DiscrepancyDetails } from './DiscrepancyDetails';

export function FrameB() {
  return (
    <div className="space-y-6">
      <Legend scenario="B" />
      <ExpectedChanges />
      <LabelComparison show="master" />
      <DiscrepancyDetails />
    </div>
  );
}