import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

interface SearchState {
  search: string
}

const initialState: SearchState = {
  search: ''
}

export const searchByNameSlice = createSlice({
  name: 'searchByName',
  initialState,
  reducers: {
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload
    },
  },
})

export const { setSearch } = searchByNameSlice.actions
export const searchReducer = searchByNameSlice.reducer
