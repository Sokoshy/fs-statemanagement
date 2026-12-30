import { create } from "zustand";

const useOpinionStore = create(set => ({
  opinion: {
    good: 0,
    bad: 0,
    neutral: 0,
  },
  increment: (type) => set(state => ({
    opinion: {
      ...state.opinion,
      [type]: state.opinion[type] + 1
    }
  })),
}))

export const useOpnion = () => useOpinionStore(state => state.opinion);
export const useOpnionFunc = () => useOpinionStore(state => state.increment);
