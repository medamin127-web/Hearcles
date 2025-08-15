import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ROUTES } from "./routeConfig";

// Import your pages
import Boutique from "../features/boutique/pages/Boutique";

export default function AppRoutes() {
  return (
    <Router>
      <Routes>
        <Route path={ROUTES.BOUTIQUE} element={<Boutique />} />
      </Routes>
    </Router>
  );
}
