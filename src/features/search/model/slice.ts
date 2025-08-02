import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

interface SearchState {
  search: string
}

const savedName = localStorage.getItem('name') || '';

const initialState: SearchState = {
  search: savedName,
}

export const searchByNameSlice = createSlice({
  name: 'searchByName',
  initialState,
  reducers: {
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload;
      localStorage.setItem('name', action.payload);
    },
  },
})

export const { setSearch } = searchByNameSlice.actions
export const searchReducer = searchByNameSlice.reducer
