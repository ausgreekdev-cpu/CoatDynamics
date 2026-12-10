import { describe, it, expect } from 'vitest';
import { haversine } from '../utils/distance';

describe('haversine edge cases', () => {
  it('antipodal points approx 20015 km', () => {
    const d = haversine({ lat: 0, lng: 0 }, { lat: 0, lng: 180 });
    expect(d).toBeGreaterThan(19900);
    expect(d).toBeLessThan(20150);
  });
  it('same point different order same distance', () => {
    const a = haversine({ lat: -33.8, lng: 151.2 }, { lat: 51.5, lng: -0.1 });
    const b = haversine({ lat: 51.5, lng: -0.1 }, { lat: -33.8, lng: 151.2 });
    expect(a).toBeCloseTo(b, 4);
  });
});
