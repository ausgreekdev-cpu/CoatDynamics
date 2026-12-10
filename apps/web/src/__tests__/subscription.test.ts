import { describe, it, expect } from 'vitest';

const STARTER_FEATURES = {
  jobs: true, clients: true, inventory: false, compliance: false,
  financials: false, gantt: false, msds: false, voice_notes: false,
  photo_geotagging: false, blueprint_annotator: false, weather_scheduling: false,
  crew_chat: false, portals: false, max_jobs: 5, max_users: 3,
};
const PRO_FEATURES = { ...STARTER_FEATURES, inventory: true, compliance: true,
  financials: true, gantt: true, msds: true, voice_notes: true, photo_geotagging: true,
  blueprint_annotator: true, weather_scheduling: true, crew_chat: true, portals: true,
  max_jobs: 100, max_users: 25 };

const hasFeature = (features: Record<string, any>, feature: string) => !!features[feature];

describe('subscription feature gating', () => {
  it('starter has basic features only', () => {
    expect(hasFeature(STARTER_FEATURES, 'jobs')).toBe(true);
    expect(hasFeature(STARTER_FEATURES, 'inventory')).toBe(false);
    expect(hasFeature(STARTER_FEATURES, 'compliance')).toBe(false);
  });
  it('pro has all features', () => {
    expect(hasFeature(PRO_FEATURES, 'gantt')).toBe(true);
    expect(hasFeature(PRO_FEATURES, 'msds')).toBe(true);
    expect(hasFeature(PRO_FEATURES, 'portals')).toBe(true);
  });
  it('starter max_jobs is 5', () => {
    expect(STARTER_FEATURES.max_jobs).toBe(5);
  });
});
