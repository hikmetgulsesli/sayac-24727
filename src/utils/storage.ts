import { CounterState, DEFAULT_COUNTER_STATE } from '../types';

const STORAGE_KEY = 'sayacim_counter_state';

export function loadCounterState(): CounterState {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored) as CounterState;
    }
  } catch {
    // ignore parse errors
  }
  return DEFAULT_COUNTER_STATE;
}

export function saveCounterState(state: CounterState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage errors
  }
}
