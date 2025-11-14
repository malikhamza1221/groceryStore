import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import OcadoHomeMock from "./pages/OcadoHomeMock";
import Groceries from "./pages/Groceries";
import Fruits from "./pages/Fruits";
import Snacks from "./pages/Snacks";
import Bakery from "./pages/Bakery";
import Dairy from "./pages/Dairy";
import Household from "./pages/Household";
import PersonalCare from "./pages/PersonalCare";
import Beauty from "./pages/Beauty";
import Pets from "./pages/Pets";
import Baby from "./pages/Baby";
import { CartProvider } from "./components/CartContext";
import Cart from "./pages/Cart";
import Drinks from "./pages/Drinks";
import Saved from "./pages/Saved";
import QuickRecord from "./pages/QuickRecord";
import RecentlyViewed from "./pages/RecentlyViewed";
import HalfPriceDeals from "./pages/HalfPriceDeals";
import ThreeForTwelve from "./pages/ThreeForTwelve";
import WeeklySavings from "./pages/WeeklySavings";
import Recipes from "./pages/Recipes";
import Trending from "./pages/Trending";
import MealIdeas from "./pages/MealIdeas";
import SmartRecord from "./pages/SmartRecord";
import ShoppingList from "./pages/ShoppingList";
import DeliveryPass from "./pages/DeliveryPass";
import AboutSmartPass from "./pages/AboutSmartPass";
import Benefits from "./pages/Benefits";
import Register from "./pages/Register";
import Login from "./pages/Login";
import FillYourFreezer from "./pages/FillYourFreezer";
import MAndSAtOcado from "./pages/M&S at Ocado";
import Summer from "./pages/Summer";
import HelpCenter from "./pages/HelpCenter";
import BookDelivery from "./pages/BookDelivery";
import Footer from "./components/Footer";
import LoginPage from "./AlMashriq/Login";
import RegisterPage from "./AlMashriq/RegisterPage";
import Packages from "./AlMashriq/Packages";




export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<OcadoHomeMock />} />
          <Route path="/groceries" element={<Groceries />} />
          <Route path="/fruits" element={<Fruits />} />
          <Route path="/snacks" element={<Snacks />} />
          <Route path="/bakery" element={<Bakery />} />
          <Route path="/dairy" element={<Dairy />} />
          <Route path="/household" element={<Household />} />
          <Route path="/personal-care" element={<PersonalCare />} />
          <Route path="/beauty" element={<Beauty />} />
          <Route path="/pets" element={<Pets />} />
          <Route path="/baby" element={<Baby />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/drinks" element={<Drinks />} />
          <Route path="/saved" element={<Saved />} />
          <Route path="/Quick" element={<QuickRecord />} />
          <Route path="/RecentlyViewed" element={<RecentlyViewed />} />
          <Route path="/HalfPriceDeals" element={<HalfPriceDeals />} />
          <Route path="/3-for-pound12" element={<ThreeForTwelve />} />
          <Route path="/WeeklySavings" element={<WeeklySavings />} />
          <Route path="/Recipes" element={<Recipes />} />
          <Route path="/Trending" element={<Trending />} />
          <Route path="/MealIdeas" element={<MealIdeas />} />
          <Route path="/Smartreorder" element={<SmartRecord />} />
          <Route path="/ShoppingLists" element={<ShoppingList />} />
          <Route path="/DeliveryPass" element={<DeliveryPass />} />
          <Route path="/About-Smart-Pass" element={<AboutSmartPass />} />
          <Route path="/Benefits" element={<Benefits />} />
          <Route path="/Register" element={<Register />} />
          <Route path="/Login" element={<Login />} />
          <Route path="/Fill-Your-Freezer" element={<FillYourFreezer />} />
          <Route path="/MAnd-SAt-Ocado" element={<MAndSAtOcado />} />
          <Route path="/summer" element={<Summer />} />
          <Route path="/Help-Center" element={<HelpCenter />} />
          <Route path="/BookDelivery" element={<BookDelivery />} />
          <Route path="/login1" element={<LoginPage />} />
          <Route path="/register1" element={<RegisterPage />} />
          <Route path="/packages" element={<Packages />} />
           

        </Routes>
        <Footer/>
      </BrowserRouter>
    </CartProvider>
  );
}
