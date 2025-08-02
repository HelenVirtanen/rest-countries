import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useAppDispatch, useAppSelector } from "../../../shared/lib/hooks";
import { setPopulationOrder } from "../model/slice";
import styles from "./PopulationSort.module.scss";

export const PopulationSort = () => {
  const dispatch = useAppDispatch();
  const populationOrder = useAppSelector(state => state.populationSort.populationOrder);
  const { t, i18n } = useTranslation();
  
  useEffect(() => {}, [i18n.language]);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch(setPopulationOrder(e.target.value as 'asc' | 'desc' | ''));
  };

  return (
    <div>
      <label htmlFor="population-sort">{t("sortByPopulation")}: </label>
      <select id="population-sort" value={populationOrder} onChange={handleChange} className={styles.sortSelect}>
        <option value="">{t("noSorting")}</option>
        <option value="asc">{t("ascending")}</option>
        <option value="desc">{t("descending")}</option>
      </select>
    </div>
  );
};
