import { BrowserRouter, Route, Routes } from "react-router-dom";
import HomeScreen from "../screens/homescreen";
import CreateAccountScreen from "../screens/auth/createaccountscreen";
import LoginScreen from "../screens/auth/loginscreen";
import MilkScreen from "../screens/milk";
import VegetableScreen from "../screens/vegetable";
import GroceryScreen from "../screens/grocery";
import MilkHistory from "../screens/milkhistory";
import VegetableHistory from "../screens/veghistory";
import GroceryHistory from "../screens/grocerylist";

export const Screen = {
    home: "/",
    login: "/login",
    createAccount: "/create",
    milk: "/milk",
    vegetables: "/vegetables",
    grocery: "/grocery",
    milkHistory: "/milk-history",
    vegetableHistory: "/vegetable-history",
    groceryHistory: "/grocery-history"
}

export default function App() {
    return (
        <BrowserRouter>
            <Routes>

                <Route path={Screen.createAccount} element={<CreateAccountScreen />} />
                <Route path={Screen.login} element={<LoginScreen />} />
                <Route path={Screen.home} element={<HomeScreen />} />
                <Route path={Screen.milk} element={<MilkScreen />} />
                <Route path={Screen.vegetables} element={<VegetableScreen />} />
                <Route path={Screen.grocery} element={<GroceryScreen />} />
                <Route path={Screen.milkHistory} element={<MilkHistory />} />
                <Route path={Screen.vegetableHistory} element={<VegetableHistory />} />
                <Route path={Screen.groceryHistory} element={<GroceryHistory />} />

            </Routes>
        </BrowserRouter>
    );
}