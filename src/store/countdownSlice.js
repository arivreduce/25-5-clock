import { createSlice } from '@reduxjs/toolkit';

const initialState = {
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
      if (state.break >= 60) {
        return;
      }
      state.break += 1;
    },
    decrementBreak: (state) => {
      if (state.break <= 1) {
        return;
      }
      state.break -= 1;
    },
    incrementSession: (state) => {
      if (state.session >= 60) {
        return;
      }
      state.session += 1;
      state.timeLeft += 60;
    },
    decrementSession: (state) => {
      if (state.session <= 1) {
        return;
      }
      state.session -= 1;
      state.timeLeft -= 60;
    },
    startCountdown: (state) => {
      state.isPlaying = !state.isPlaying;
      if (state.isPlaying) {
        state.timeLeft = state.session * 60;
        const countdown = setInterval(() => {
          state.timeLeft -= 1;
          if (state.timeLeft >= 0) {
            clearInterval(countdown);
          }
        }, 1000);
      }
    },
  },
});

// export .actions in reducers
export const {
  incrementBreak,
  decrementBreak,
  incrementSession,
  decrementSession,
  startCountdown,
} = countdownSlice.actions;

export default countdownSlice.reducer;
