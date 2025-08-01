import { useGetAllCountriesQuery } from "../../shared/api/countries";
import styles from './CountriesPage.module.scss';

export const CountriesPage = () => {
  const { data: countries, isLoading, error } = useGetAllCountriesQuery();

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading</p>;

  return (
    <div className={styles.countriesCatalog}>
      {countries?.map((country) => (
        <div key={country.cca3} className={styles.countryCard}>
          <img className={styles.countryFlag} src={country.flags.svg} alt={`Флаг ${country.name.common}`} />
          <h2 className={styles.countryName}>{country.name.common}</h2>
        </div>
      ))}
    </div>
  );
}
