import { z } from 'zod';
import {
  SortOrder,
  SubmissionScoreFilter,
  SubmissionSortBy,
  SubmissionStatus,
  type ListChallengeSubmissionsParams,
} from '@/api/generated';

export const PAGE_SIZE_OPTIONS = [5, 10, 20, 50] as const;

export const SUBMISSIONS_SEARCH_DEFAULTS = {
  limit: 5,
  offset: 0,
  sortBy: 'createdAt',
  sortOrder: 'desc',
  search: '',
  status: '',
  score: '',
} as const;

export const submissionsSearchSchema = z.object({
  limit: z.coerce
    .number()
    .min(1)
    .max(50)
    .optional()
    .default(SUBMISSIONS_SEARCH_DEFAULTS.limit),
  offset: z.coerce
    .number()
    .min(0)
    .optional()
    .default(SUBMISSIONS_SEARCH_DEFAULTS.offset),
  sortBy: z
    .enum(SubmissionSortBy)
    .optional()
    .default(SUBMISSIONS_SEARCH_DEFAULTS.sortBy),
  sortOrder: z
    .enum(SortOrder)
    .optional()
    .default(SUBMISSIONS_SEARCH_DEFAULTS.sortOrder),
  search: z
    .string()
    .max(200)
    .optional()
    .default(SUBMISSIONS_SEARCH_DEFAULTS.search),
  status: z
    .union([z.literal(''), z.enum(SubmissionStatus)])
    .optional()
    .default(SUBMISSIONS_SEARCH_DEFAULTS.status),
  score: z
    .union([z.literal(''), z.enum(SubmissionScoreFilter)])
    .optional()
    .default(SUBMISSIONS_SEARCH_DEFAULTS.score),
});

export type SubmissionsSearch = z.infer<typeof submissionsSearchSchema>;

export function toListParams(
  search: SubmissionsSearch,
): ListChallengeSubmissionsParams {
  return {
    limit: search.limit,
    offset: search.offset,
    sortBy: search.sortBy,
    sortOrder: search.sortOrder,
    ...(search.search ? { search: search.search } : {}),
    ...(search.status ? { status: search.status } : {}),
    ...(search.score ? { score: search.score } : {}),
  };
}
