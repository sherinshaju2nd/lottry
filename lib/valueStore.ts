/** A value kept outside React state, for `useSyncExternalStore`: setting it redraws only its readers. */
export interface ValueStore<T> {
  get: () => T;
  /** The first value: what the server rendered. */
  getInitial: () => T;
  set: (next: T) => void;
  subscribe: (onChange: () => void) => () => void;
}

export const createValueStore = <T>(initial: T): ValueStore<T> => {
  let value = initial;
  const listeners = new Set<() => void>();
  return {
    get: () => value,
    getInitial: () => initial,
    set: (next) => {
      if (Object.is(next, value)) return;
      value = next;
      listeners.forEach((notify) => notify());
    },
    subscribe: (onChange) => {
      listeners.add(onChange);
      return () => listeners.delete(onChange);
    },
  };
};
