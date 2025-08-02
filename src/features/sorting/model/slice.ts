import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface SortState {
  populationOrder: 'asc' | 'desc' | '';
}

const storedValue = localStorage.getItem('sort');
const validSortValues = ['asc', 'desc', ''] as const;
const isValid = validSortValues.includes(storedValue as any);
const savedSortOrder: 'asc' | 'desc' | '' = isValid ? storedValue as 'asc' | 'desc' | '' : '';

const initialState: SortState = {
  populationOrder: savedSortOrder,
};

export const sortSlice = createSlice({
  name: 'populationSort',
  initialState,
  reducers: {
    setPopulationOrder: (state, action: PayloadAction<'asc' | 'desc' | ''>) => {
      state.populationOrder = action.payload;
      localStorage.setItem('sort', action.payload);
    },
  },
});

export const { setPopulationOrder } = sortSlice.actions;
export const sortReducer = sortSlice.reducer;
