import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface SortState {
  populationOrder: 'asc' | 'desc' | '';
}

const initialState: SortState = {
  populationOrder: '',
};

export const sortSlice = createSlice({
  name: 'populationSort',
  initialState,
  reducers: {
    setPopulationOrder: (state, action: PayloadAction<'asc' | 'desc' | ''>) => {
      state.populationOrder = action.payload;
    },
  },
});

export const { setPopulationOrder } = sortSlice.actions;
export const sortReducer = sortSlice.reducer;
