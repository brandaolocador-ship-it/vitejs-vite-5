import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import CadastroPage from "./pages/CadastroPage";
import ListaPage from "./pages/ListaPage";
import VisualizacaoPage from "./pages/VisualizacaoPage";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/cadastrar" element={<CadastroPage />} />
          <Route path="/listar" element={<ListaPage />} />
          <Route path="/visualizar/:id" element={<VisualizacaoPage />} />
          <Route path="/" element={<CadastroPage />} />
        </Route>
      </Routes>
    </Router>
  );
}
