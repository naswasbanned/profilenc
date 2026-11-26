/**
 * Safe timezone formatting helper for the `now_board` Live Local Clock widget.
 * Never throws on user-typed or invalid IANA timezone names; falls back to UTC.
 */

export const POPULAR_TIMEZONES = [
  { value: 'UTC', label: 'UTC (Coordinated Universal Time)' },
  { value: 'Asia/Jakarta', label: 'Jakarta (WIB, UTC+7)' },
  { value: 'Asia/Singapore', label: 'Singapore (SGT, UTC+8)' },
  { value: 'Asia/Tokyo', label: 'Tokyo (JST, UTC+9)' },
  { value: 'Asia/Seoul', label: 'Seoul (KST, UTC+9)' },
  { value: 'Asia/Kolkata', label: 'India (IST, UTC+5:30)' },
  { value: 'Australia/Sydney', label: 'Sydney (AEST/AEDT)' },
  { value: 'Europe/London', label: 'London (GMT/BST)' },
  { value: 'Europe/Berlin', label: 'Berlin (CET/CEST)' },
  { value: 'America/New_York', label: 'New York (EST/EDT)' },
  { value: 'America/Chicago', label: 'Chicago (CST/CDT)' },
  { value: 'America/Los_Angeles', label: 'Los Angeles (PST/PDT)' },
  { value: 'America/Sao_Paulo', label: 'Sao Paulo (BRT)' },
];

export function formatClockForTimezone(timezone, date = new Date()) {
  const candidate = typeof timezone === 'string' && timezone.trim() ? timezone.trim() : 'UTC';
  let resolvedTz = candidate;
  let isValid = true;

  try {
    new Intl.DateTimeFormat('en-US', { timeZone: resolvedTz }).format(date);
  } catch {
    resolvedTz = 'UTC';
    isValid = false;
  }

  const time12Parts = new Intl.DateTimeFormat('en-US', {
    timeZone: resolvedTz,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).formatToParts(date);

  const hour24Parts = new Intl.DateTimeFormat('en-US', {
    timeZone: resolvedTz,
    hour: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);

  const dayLabel = new Intl.DateTimeFormat('en-US', {
    timeZone: resolvedTz,
    weekday: 'short',
  }).format(date);

  const hourPart = time12Parts.find((p) => p.type === 'hour')?.value || '12';
  const minutePart = time12Parts.find((p) => p.type === 'minute')?.value || '00';
  const dayPeriod = time12Parts.find((p) => p.type === 'dayPeriod')?.value || 'AM';
  const hour24 = Number(hour24Parts.find((p) => p.type === 'hour')?.value ?? 12);

  return {
    time: `${hourPart}:${minutePart}`,
    period: dayPeriod,
    time12: `${hourPart}:${minutePart} ${dayPeriod}`,
    dayLabel,
    hour24,
    isDaytime: hour24 >= 6 && hour24 < 18,
    timezone: resolvedTz,
    isValid,
  };
}
