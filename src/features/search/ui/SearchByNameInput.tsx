import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useAppDispatch, useAppSelector } from "../../../shared/lib/hooks";
import { setSearch } from "../model/slice";
import styles from "../ui/SearchByNameInoyt.module.scss"

export const SearchByNameInput = () => {
  const dispatch = useAppDispatch();
  const query = useAppSelector(state => state.searchByName.search);

  const { t, i18n } = useTranslation();
    
    useEffect(() => {}, [i18n.language]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearch(e.target.value));
  };

  return (
    <div>
      <label htmlFor="search">{t("searchByName")}: </label>
      <input
        type="text"
        id="search"
        value={query}
        onChange={handleChange}
        placeholder={t("enterCountryName")}
        className={styles.searchInput}
      />
    </div>
  );
};
