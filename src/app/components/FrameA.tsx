import { Legend } from './Legend';
import { LabelComparison } from './LabelComparison';
import { DiscrepancyDetails } from './DiscrepancyDetails';

export function FrameA() {
  return (
    <div className="space-y-6">
      <Legend scenario="A" />
      <LabelComparison />
      <DiscrepancyDetails />
    </div>
  );
}