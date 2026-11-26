import { describe, it, expect } from 'vitest';
import { formatClockForTimezone } from './nowClock';

describe('formatClockForTimezone', () => {
  it('formats a valid IANA timezone and computes daytime status', () => {
    // 2026-06-15 05:30 UTC -> 12:30 PM in Asia/Jakarta (UTC+7, daytime)
    const sample = new Date('2026-06-15T05:30:00Z');
    const result = formatClockForTimezone('Asia/Jakarta', sample);
    expect(result.isValid).toBe(true);
    expect(result.timezone).toBe('Asia/Jakarta');
    expect(result.time12).toBe('12:30 PM');
    expect(result.hour24).toBe(12);
    expect(result.isDaytime).toBe(true);
  });

  it('detects nighttime hours accurately', () => {
    // 2026-06-15 22:15 UTC -> 10:15 PM UTC (nighttime)
    const sample = new Date('2026-06-15T22:15:00Z');
    const result = formatClockForTimezone('UTC', sample);
    expect(result.isValid).toBe(true);
    expect(result.isDaytime).toBe(false);
    expect(result.hour24).toBe(22);
  });

  it('falls back gracefully to UTC when given an invalid timezone', () => {
    const sample = new Date('2026-06-15T08:00:00Z');
    const result = formatClockForTimezone('Mars/Olympus_Mons', sample);
    expect(result.isValid).toBe(false);
    expect(result.timezone).toBe('UTC');
    expect(result.hour24).toBe(8);
  });
});
