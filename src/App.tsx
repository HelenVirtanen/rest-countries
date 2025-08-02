import { CountriesPage } from "./pages/CountriesPage/CountriesPage";
import { Header } from "./widgets/Header/ui/Header";
import { FilterSortPanel } from './widgets/FilterSortPanel/ui/FilterSortPanel';

function App() {
  return (
    <>
      <Header />
      <FilterSortPanel />
      <CountriesPage />
    </>
  );
}

export default App;
