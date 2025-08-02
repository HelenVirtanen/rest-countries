import { useAppDispatch, useAppSelector } from "../../../shared/lib/hooks";
import { setPopulationOrder } from "../model/slice";
import styles from "./PopulationSort.module.scss";

export const PopulationSort = () => {
  const dispatch = useAppDispatch();
  const populationOrder = useAppSelector(state => state.populationSort.populationOrder);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch(setPopulationOrder(e.target.value as 'asc' | 'desc' | ''));
  };

  return (
    <div>
      <label htmlFor="population-sort">Sort by population: </label>
      <select id="population-sort" value={populationOrder} onChange={handleChange} className={styles.sortSelect}>
        <option value="">No sorting</option>
        <option value="asc">Ascending</option>
        <option value="desc">Descending</option>
      </select>
    </div>
  );
};
