import { configureStore } from '@reduxjs/toolkit'
import { restCountriesApi } from '../shared/api/countries'

export const store = configureStore({
  reducer: {
    [restCountriesApi.reducerPath]: restCountriesApi.reducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat(restCountriesApi.middleware),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
