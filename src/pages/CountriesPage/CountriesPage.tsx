import {
  useGetAllCountriesQuery
} from "../../shared/api/countries";
import { useAppSelector } from "../../shared/lib/hooks";
import styles from "./CountriesPage.module.scss";

export const CountriesPage = () => {
  const { data: countries, isLoading, error } = useGetAllCountriesQuery();
  const selectedRegion = useAppSelector((state) => state.regionFilter.region);
  const searchCountryByName = useAppSelector(state => state.searchByName.search.toLowerCase());
  const populationOrder = useAppSelector((state) => state.populationSort.populationOrder);

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading</p>;

  let filteredCountries = selectedRegion
    ? countries?.filter(country => country.region === selectedRegion)
    : countries;

    if (filteredCountries && searchCountryByName) {
    filteredCountries = filteredCountries.filter((country) =>
      country.name.common.toLowerCase().includes(searchCountryByName)
    );
  }

  if (filteredCountries && populationOrder) {
    filteredCountries = [...filteredCountries].sort((a, b) => {
      if (populationOrder === 'asc') return a.population - b.population;
      if (populationOrder === 'desc') return b.population - a.population;
      return 0;
    });
  }

  return (
    <div className={styles.countriesCatalog}>
      {filteredCountries?.map((country) => (
        <div key={country.cca3} className={styles.countryCard}>
          <img
            className={styles.countryFlag}
            src={country.flags.svg}
            alt={`Флаг ${country.name.common}`}
          />
          <h2 className={styles.countryName}>{country.name.common}</h2>
        </div>
      ))}
    </div>
  );
};
