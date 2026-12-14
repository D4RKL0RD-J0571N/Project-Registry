import type { ReviewDecision, ReviewStatus } from '../types';

const STORAGE_KEY = 'project-backpack-review-decisions-v1';

export type ReviewMap = Record<string, ReviewDecision>;

export function loadReviews(): ReviewMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

export function saveReview(
  current: ReviewMap,
  candidateId: string,
  status: ReviewStatus,
  note: string
): ReviewMap {
  const next: ReviewMap = {
    ...current,
    [candidateId]: {
      status,
      note,
      updatedAt: new Date().toISOString(),
    },
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
  return next;
}
