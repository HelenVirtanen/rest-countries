import { CountriesPage } from "./pages/CountriesPage/CountriesPage";
import { Header } from "./widgets/Header/ui/Header";
import { RegionFilter } from "./features/filter-by-region/ui/RegionFilter";

function App() {
  return (
    <>
      <Header />
      <RegionFilter />
      <CountriesPage />
    </>
  );
}

export default App;
