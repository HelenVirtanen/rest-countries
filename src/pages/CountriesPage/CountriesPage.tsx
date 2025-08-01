import {
  useGetAllCountriesQuery
} from "../../shared/api/countries";
import { useAppSelector } from "../../shared/lib/hooks";
import styles from "./CountriesPage.module.scss";

export const CountriesPage = () => {
  const { data: countries, isLoading, error } = useGetAllCountriesQuery();
  const selectedRegion = useAppSelector((state) => state.regionFilter.region);

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading</p>;

  const filteredCountries = selectedRegion
    ? countries?.filter(country => country.region === selectedRegion)
    : countries;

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
