import { Route, Routes } from "react-router";
import HomePage from "../pages/HomePage";
import NotFoundPage from "../pages/NotFoundPage";
import ShopPage from "../pages/ShopPage";
import { pages } from "./pages";
import RootLayout from "./RootLayout";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<HomePage />} />
        <Route path="shop" element={<ShopPage />} />
        <Route path="shop/:position" element={<ShopPage />} />
        <Route path="product/:slug" element={<pages.product />} />
        <Route path="finder" element={<pages.finder />} />
        <Route path="collections" element={<pages.collections />} />
        <Route path="journal" element={<pages.journal />} />
        <Route path="about" element={<pages.about />} />
        <Route path="help" element={<pages.help />} />
        <Route path="checkout" element={<pages.checkout />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
