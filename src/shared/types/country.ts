// shared/types/country.ts
export interface CountryName {
  official: string
  common: string
}

export interface CountryNativeName {
  official?: string
  common?: string
}

export interface Country {
  name: {
    official: string
    common: string
    nativeName?: Record<string, CountryNativeName>
  }
  flags: {
    png: string
    svg: string
  }
  region: string
  population: number
  borders?: string[]
  cca3: string
  translations?: Record<string, CountryNativeName>
}
