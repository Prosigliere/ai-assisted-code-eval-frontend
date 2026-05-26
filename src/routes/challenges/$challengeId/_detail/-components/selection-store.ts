import { create } from 'zustand';
import type { SubmissionDto } from '@/api/generated';

const EMPTY: ReadonlyMap<string, SubmissionDto> = new Map();

type SelectionStore = {
  challengeId: string | null;
  selected: Map<string, SubmissionDto>;
  toggle: (challengeId: string, submission: SubmissionDto) => void;
  setMany: (
    challengeId: string,
    submissions: SubmissionDto[],
    value: boolean,
  ) => void;
  clear: () => void;
};

function baseFor(state: SelectionStore, challengeId: string) {
  return state.challengeId === challengeId ? state.selected : new Map();
}

const useSelectionStore = create<SelectionStore>((set) => ({
  challengeId: null,
  selected: new Map(),
  toggle: (challengeId, submission) =>
    set((state) => {
      const selected = new Map(baseFor(state, challengeId));
      if (selected.has(submission.id)) selected.delete(submission.id);
      else selected.set(submission.id, submission);
      return { challengeId, selected };
    }),
  setMany: (challengeId, submissions, value) =>
    set((state) => {
      const selected = new Map(baseFor(state, challengeId));
      for (const submission of submissions) {
        if (value) selected.set(submission.id, submission);
        else selected.delete(submission.id);
      }
      return { challengeId, selected };
    }),
  clear: () => set({ selected: new Map() }),
}));

export function useSelected(challengeId: string) {
  return useSelectionStore((s) =>
    s.challengeId === challengeId ? s.selected : EMPTY,
  );
}

export function useIsSelected(challengeId: string, id: string) {
  return useSelectionStore(
    (s) => s.challengeId === challengeId && s.selected.has(id),
  );
}

export function useSelectionActions() {
  const toggle = useSelectionStore((s) => s.toggle);
  const setMany = useSelectionStore((s) => s.setMany);
  const clear = useSelectionStore((s) => s.clear);
  return { toggle, setMany, clear };
}

export { useSelectionStore };
