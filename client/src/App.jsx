import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout/Layout.jsx";
import Home from "./pages/Home.jsx";
import SecurityServices from "./pages/SecurityServices.jsx";
import FinancialServices from "./pages/FinancialServices.jsx";
import Resources from "./pages/Resources.jsx";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/solutions/security-services"
          element={<SecurityServices />}
        />
        <Route
          path="/industry-overview/financial-services"
          element={<FinancialServices />}
        />
        <Route path="/resources" element={<Resources />} />
      </Routes>
    </Layout>
  );
}
