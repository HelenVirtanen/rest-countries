import { configureStore } from '@reduxjs/toolkit'
import { restCountriesApi } from '../shared/api/countries'
import { regionFilterReducer } from '../features/filter-by-region/model/slice'
import { sortReducer } from '../features/sorting/model/slice'
import { searchReducer } from '../features/search/model/slice'

export const store = configureStore({
  reducer: {
    [restCountriesApi.reducerPath]: restCountriesApi.reducer,
    regionFilter: regionFilterReducer,
    populationSort: sortReducer,
    searchByName: searchReducer
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat(restCountriesApi.middleware),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
