export interface CounterState {
  value: number;
  min: number;
  max: number;
}

export const DEFAULT_COUNTER_STATE: CounterState = {
  value: 0,
  min: 0,
  max: 99999,
};
