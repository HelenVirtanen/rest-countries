import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { Country } from './types/country';


export const restCountriesApi = createApi({
  reducerPath: 'restCountriesApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://restcountries.com/v3.1/' }),
  endpoints: builder => ({
    getAllCountries: builder.query<Country[], void>({
      query: () => 'all?fields=name,flags,region,population,borders,cca3,translations',
    }),
    getCountryByCode: builder.query<Country, string>({
      query: (code) => `alpha/${code}`,
    }),
  }),
})

export const { useGetAllCountriesQuery, useGetCountryByCodeQuery } = restCountriesApi
