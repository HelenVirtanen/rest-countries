import { useAppDispatch, useAppSelector } from "../../../shared/lib/hooks";
import { setSearch } from "../model/slice";
import styles from "../ui/SearchByNameInoyt.module.scss"

export const SearchByNameInput = () => {
  const dispatch = useAppDispatch();
  const query = useAppSelector(state => state.searchByName.search);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearch(e.target.value));
  };

  return (
    <div>
      <label htmlFor="search">Search by name: </label>
      <input
        type="text"
        id="search"
        value={query}
        onChange={handleChange}
        placeholder="Enter country name"
        className={styles.searchInput}
      />
    </div>
  );
};
