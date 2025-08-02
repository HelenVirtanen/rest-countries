import { CountriesPage } from "./pages/CountriesPage/CountriesPage";
import { Header } from "./widgets/Header/ui/Header";
import { FilterSortPanel } from "./widgets/FilterSortPanel/ui/FilterSortPanel";
import { Route, Routes } from "react-router-dom";
import { CountryDetails } from "./pages/CountryDetailsPage/CountryDetailsPage";

function App() {
  return (
    <>
      <Header />
      <FilterSortPanel />
      <Routes>
        <Route path="/" element={<CountriesPage />} />
        <Route path="/country/:code" element={<CountryDetails />} />
      </Routes>
    </>
  );
}

export default App;
