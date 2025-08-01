import { CountriesPage } from "./pages/CountriesPage/CountriesPage";
import { Header } from "./widgets/Header/ui/Header";
import { RegionFilter } from "./features/filter-by-region/ui/RegionFilter";
import { PopulationSort } from "./features/sorting/ui/PopulationSort";

function App() {
  return (
    <>
      <Header />
      <RegionFilter />
      <PopulationSort />
      <CountriesPage />
    </>
  );
}

export default App;
