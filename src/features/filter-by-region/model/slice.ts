import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

interface FilterState {
  region: string
}

const initialState: FilterState = {
  region: ''
}

export const regionFilterSlice = createSlice({
  name: 'regionFilter',
  initialState,
  reducers: {
    setRegion(state, action: PayloadAction<string>) {
      state.region = action.payload
    },
  },
})

export const { setRegion } = regionFilterSlice.actions
export const regionFilterReducer = regionFilterSlice.reducer
