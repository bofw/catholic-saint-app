import type { Saint } from '../types/saint';
import { januarySaints } from './months/january';
import { februarySaints } from './months/february';
import { marchSaints } from './months/march';
import { aprilSaints } from './months/april';
import { maySaints } from './months/may';
import { juneSaints } from './months/june';
import { julySaints } from './months/july';
import { augustSaints } from './months/august';
import { septemberSaints } from './months/september';
import { octoberSaints } from './months/october';
import { novemberSaints } from './months/november';
import { decemberSaints } from './months/december';

// Combine all saints from all months
export const saints: Saint[] = [
  ...januarySaints,
  ...februarySaints,
  ...marchSaints,
  ...aprilSaints,
  ...maySaints,
  ...juneSaints,
  ...julySaints,
  ...augustSaints,
  ...septemberSaints,
  ...octoberSaints,
  ...novemberSaints,
  ...decemberSaints,
];

// Helper to get saint by date (MM-DD format)
export function getSaintByDate(monthDay: string): Saint | undefined {
  return saints.find(saint => saint.feastDay === monthDay);
}

// Helper to get today's saint
export function getTodaysSaint(): Saint | undefined {
  const today = new Date();
  const monthDay = `${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  return getSaintByDate(monthDay);
}

// Get all saints for a specific month (1-12)
export function getSaintsByMonth(month: number): Saint[] {
  const monthStr = String(month).padStart(2, '0');
  return saints.filter(saint => saint.feastDay.startsWith(monthStr + '-'));
}

// Get total count of saints
export function getSaintsCount(): number {
  return saints.length;
}
