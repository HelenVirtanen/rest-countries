import { useTranslation } from "react-i18next";
import { useParams, useNavigate } from "react-router-dom";
import { useGetCountryByCodeQuery } from "../../shared/api/countries";
import { getCountryName } from "../../shared/lib/getCountryName";
import styles from "./CountryDetailsPage.module.scss";

export const CountryDetails = () => {
  const { t, i18n } = useTranslation();

  const { code } = useParams<{ code: string }>();
  const navigate = useNavigate();

  const { data, isLoading, error } = useGetCountryByCodeQuery(code || "");

  const country = Array.isArray(data) ? data[0] : data;

  if (isLoading) return <p>Loading...</p>;
  if (error || !country) return <p>Error loading country</p>;
  if (!country) return <p>Country not found</p>;
  if (!country.name) return <p>No name data</p>;

  return (
    <div className={styles.details}>
      <h2 className={styles.detailsTitle}>{getCountryName(country, i18n.language)}</h2>
      <img
        className={styles.detailsFlag}
        src={country.flags.svg}
        alt={`${t("flag")} ${getCountryName(country, i18n.language)}`}
      />

      <div className={styles.detailsContent}>
        <ul className={styles.detailsColumn}>
          <li>
            <strong>{t("region")}:</strong> {country.region}
          </li>
          <li>
            <strong>{t("subregion")}:</strong> {country.subregion}
          </li>
        </ul>

        <ul className={styles.detailsColumn}>
          <li>
            <strong>{t("area")}:</strong> {country.area.toLocaleString()}
          </li>
          <li>
            <strong>{t("population")}:</strong>{" "}
            {country.population.toLocaleString()}
          </li>
        </ul>

        <ul className={styles.detailsColumn}>
          <li>
            <strong>{t("capital")}:</strong> {country.capital}
          </li>
          <li>
            <strong>{t("currency")}:</strong>{" "}
            {country.currencies
              ? Object.values(country.currencies)
                  .map((currency: any) => currency.name)
                  .join(", ")
              : t("noData")}
          </li>
          <li>
            <strong>{t("timezones")}:</strong> from{" "}
            {country.timezones[0]} to{" "}
            {country.timezones[country.timezones.length - 1]}
          </li>
          <li>
            <strong>{t("languages")}:</strong>{" "}
            {country.languages
              ? Object.values(country.languages).join(", ")
              : t("noData")}
          </li>
        </ul>
      </div>

      {country.borders && country.borders.length > 0 && (
        <article className={styles.borderCountries}>
          <h3>{t("borderCountries")}:</h3>
          <ul className={styles.bordersList}>
            {country.borders.map((borderCode: string) => (
              <li key={borderCode}>
                <button onClick={() => navigate(`/country/${borderCode}`)}>
                  {borderCode}
                </button>
              </li>
            ))}
          </ul>
        </article>
      )}
      <button onClick={() => navigate(-1)} className={styles.backButton}>
        ← {t("back")}
      </button>
    </div>
  );
};
