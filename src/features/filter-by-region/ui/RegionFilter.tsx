import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useAppDispatch, useAppSelector } from "../../../shared/lib/hooks";
import { setRegion } from "../model/slice";
import styles from "./ReagionFilter.module.scss"

export const RegionFilter = () => {
  const REGIONS = [
    "Africa",
    "Americas",
    "Antarctic",
    "Asia",
    "Europe",
    "Oceania",
  ];

  const { t, i18n } = useTranslation();
    
  useEffect(() => {}, [i18n.language]);
  
  const dispatch = useAppDispatch();
  const selectedRegion = useAppSelector((state) => state.regionFilter.region);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch(setRegion(e.target.value));
  };

  return (
    <div>
      <label htmlFor="region-select">{t("filterByRegion")}: </label>
      <select id="region-select" value={selectedRegion} onChange={handleChange} className={styles.regionSelect}>
        <option value="">{t("allRegions")}</option>
        {REGIONS.map((region) => (
          <option key={region} value={region}>
            {region}
          </option>
        ))}
      </select>
    </div>
  );
};
