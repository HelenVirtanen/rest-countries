import {
  useGetAllCountriesQuery
} from "../../shared/api/countries";
import { useAppSelector } from "../../shared/lib/hooks";
import { useTranslation } from "react-i18next";
import { getCountryName } from "../../shared/lib/getCountryName";
import styles from "./CountriesPage.module.scss";
import { useNavigate } from 'react-router-dom';

export const CountriesPage = () => {
  const { data: countries, isLoading, error } = useGetAllCountriesQuery();
  const selectedRegion = useAppSelector((state) => state.regionFilter.region);
  const searchCountryByName = useAppSelector(state => state.searchByName.search.toLowerCase());
  const populationOrder = useAppSelector((state) => state.populationSort.populationOrder);
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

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
        <div key={country.cca3} className={styles.countryCard} onClick={() => navigate(`/country/${country.cca3}`)}>
          <img
            className={styles.countryFlag}
            src={country.flags.svg}
            alt={`${t("flag")} ${getCountryName(country, i18n.language)}`}
          />
          <h2 className={styles.countryName}>{getCountryName(country, i18n.language)}</h2>
        </div>
      ))}
    </div>
  );
};
