import { useState, useEffect, useCallback } from 'react';
import { CounterState } from '../types';
import { loadCounterState, saveCounterState } from '../utils/storage';

export function useCounter() {
  const [state, setState] = useState<CounterState>(() => loadCounterState());

  useEffect(() => {
    saveCounterState(state);
  }, [state]);

  const increment = useCallback(() => {
    setState(prev => ({
      ...prev,
      value: Math.min(prev.value + 1, prev.max),
    }));
  }, []);

  const decrement = useCallback(() => {
    setState(prev => ({
      ...prev,
      value: Math.max(prev.value - 1, prev.min),
    }));
  }, []);

  const reset = useCallback(() => {
    setState(prev => ({
      ...prev,
      value: 0,
    }));
  }, []);

  const setValue = useCallback((value: number) => {
    setState(prev => ({
      ...prev,
      value: Math.max(prev.min, Math.min(value, prev.max)),
    }));
  }, []);

  return {
    value: state.value,
    min: state.min,
    max: state.max,
    increment,
    decrement,
    reset,
    setValue,
  };
}
