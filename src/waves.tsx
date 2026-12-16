import { BrowserRouter, Route, Routes } from "react-router-dom";

import { ROUTES } from "./Routes";

import { TapePage } from "./pages/tapePage/tapePage";
import TilePage from "./pages/tilePage/tilePage";
import AuthPage from "./pages/authPage/authPage"
import { DraftPage } from "./pages/draftPage/draftPage"

import { WavesLayout } from "./wavesLayout";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<WavesLayout />}>
          <Route path={ROUTES.TILE} element={<TilePage />} />
          <Route path={`${ROUTES.TILE}/:id`} element={<TapePage />} />
          <Route path={`${ROUTES.AUTH}`} element={<AuthPage />} />
          <Route path={`${ROUTES.DRAFT}`} element={<DraftPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
