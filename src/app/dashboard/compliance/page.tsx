import { ComplianceClient } from '@/components/dashboard/compliance/ComplianceClient';

export default function CompliancePage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold font-headline">Compliance Tracker</h1>
      <ComplianceClient />
    </div>
  );
}
