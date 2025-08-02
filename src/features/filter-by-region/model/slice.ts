import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

interface FilterState {
  region: string
}

const savedRegion = localStorage.getItem('region') || '';

const initialState: FilterState = {
  region: savedRegion,
}

export const regionFilterSlice = createSlice({
  name: 'regionFilter',
  initialState,
  reducers: {
    setRegion(state, action: PayloadAction<string>) {
      state.region = action.payload;
      localStorage.setItem('region', action.payload);
    },
  },
})

export const { setRegion } = regionFilterSlice.actions
export const regionFilterReducer = regionFilterSlice.reducer
