import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import React from 'react';


export const useCounterStore = create(
  persist(
    (set) => ({
      count: 0,
      increase: () => set((state) => ({ count: state.count + 1 })),
      decrease: () => set((state) => ({ count: state.count - 1 })),
      reset: () => set({ count: 0 }),
    }),
    {
      name: 'counter-storage',
    }
  )
);




export default function Counter() {
  const { count, increase, decrease, reset } = useCounterStore();

  return (
    <div style={{ textAlign: 'center', marginTop: '2rem' }}>
      <h1>Count: {count}</h1>
      <button onClick={increase}>+</button>
      <button onClick={decrease}>-</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

