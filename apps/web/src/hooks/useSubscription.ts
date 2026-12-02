import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

export type PlanTier = 'starter' | 'pro' | 'enterprise';

export interface Plan {
  tier: PlanTier;
  name: string;
  price_monthly_cents: number;
  price_yearly_cents: number;
  features: Record<string, any>;
}

export function useSubscription() {
  const [plan, setPlan] = useState<Plan | null>(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    const { data: prof } = await supabase.from('profiles').select('tenant_id').eq('id', (await supabase.auth.getUser()).data.user?.id).single();
    if (!prof?.tenant_id) { setLoading(false); return; }
    const { data: sub } = await supabase.from('subscriptions').select('*').eq('tenant_id', prof.tenant_id).single();
    const { data: defs } = await supabase.from('plan_definitions').select('*').eq('active', true);
    const active = sub?.plan_tier || 'starter';
    const def = (defs || []).find((d: any) => d.tier === active);
    setPlan(def || { tier: active as PlanTier, name: active, price_monthly_cents: 0, price_yearly_cents: 0, features: {} });
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const has = (feature: string) => !!plan?.features[feature];
  const tier = plan?.tier || 'starter';

  return { plan, loading, has, tier };
}

export const STARTER_PLAN: Plan = {
  tier: 'starter',
  name: 'Starter',
  price_monthly_cents: 0,
  price_yearly_cents: 0,
  features: { jobs: true, clients: true, inventory: false, compliance: false, financials: false, gantt: false, msds: false, voice_notes: false, photo_geotagging: false, blueprint_annotator: false, weather_scheduling: false, crew_chat: false, portals: false, max_jobs: 5, max_users: 3 },
};
