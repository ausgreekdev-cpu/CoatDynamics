import { useSubscription } from '../hooks/useSubscription';

interface FeatureGateProps { feature: string; children: React.ReactNode; fallback?: React.ReactNode }
export default function FeatureGate({ feature, children, fallback }: FeatureGateProps) {
  const { has, loading, tier } = useSubscription();
  if (loading) return <div className="p-4">Checking access...</div>;
  if (!has(feature)) {
    return fallback ?? (
      <div className="p-6 border rounded bg-amber-50">
        <h3 className="font-semibold mb-2">Upgrade required</h3>
        <p className="text-sm mb-4">The <strong>{feature}</strong> feature is not available on the {tier} plan.</p>
        <button className="bg-blue-600 text-white px-4 py-2 rounded">View plans</button>
      </div>
    );
  }
  return <>{children}</>;
}
