import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  current: 'Session',
  break: 5,
  session: 25,
  timeLeft: 1500,
  isPlaying: false,
};

export const countdownSlice = createSlice({
  name: 'countdown',
  initialState,
  reducers: {
    incrementBreak: (state) => {
      if (state.isPlaying || state.break >= 60) {
        return;
      }
      state.break += 1;
      if (state.current === 'Break') state.timeLeft = state.break * 60;
    },
    decrementBreak: (state) => {
      if (state.isPlaying || state.break <= 1) {
        return;
      }
      state.break -= 1;
    },
    incrementSession: (state) => {
      if (state.isPlaying || state.session >= 60) {
        return;
      }
      state.session += 1;
      state.timeLeft = state.session * 60;
      if (state.current === 'Session') state.timeLeft = state.session * 60;
    },
    decrementSession: (state) => {
      if (state.isPlaying || state.session <= 1) {
        return;
      }
      state.session -= 1;
      state.timeLeft = state.session * 60;
    },
    toggleCountdown: (state) => {
      state.isPlaying = !state.isPlaying;
    },
    tick: (state) => {
      if (state.timeLeft > 0) {
        state.timeLeft -= 1;
      } else {
        if (state.current === 'Session') {
          state.current = 'Break';
          state.timeLeft = state.break * 60;
        } else {
          state.current = 'Session';
          state.timeLeft = state.session * 60;
        }
      }
    },
    reset: (state) => {
      state.current = 'Session';
      state.break = 5;
      state.session = 25;
      state.timeLeft = 1500;
      state.isPlaying = false;
    },
  },
});

// export .actions in reducers
export const {
  incrementBreak,
  decrementBreak,
  incrementSession,
  decrementSession,
  toggleCountdown,
  tick,
  reset,
} = countdownSlice.actions;

export default countdownSlice.reducer;
