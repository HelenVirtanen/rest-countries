import { useAppDispatch, useAppSelector } from "../../../shared/lib/hooks";
import { setRegion } from "../model/slice";

export const RegionFilter = () => {
  const REGIONS = [
    "Africa",
    "Americas",
    "Antarctic",
    "Asia",
    "Europe",
    "Oceania",
  ];
  
  const dispatch = useAppDispatch();
  const selectedRegion = useAppSelector((state) => state.regionFilter.region);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch(setRegion(e.target.value));
  };

  return (
    <div style={{ margin: "20px" }}>
      <label htmlFor="region-select">Filter by region: </label>
      <select id="region-select" value={selectedRegion} onChange={handleChange}>
        <option value="">All regions</option>
        {REGIONS.map((region) => (
          <option key={region} value={region}>
            {region}
          </option>
        ))}
      </select>
    </div>
  );
};
