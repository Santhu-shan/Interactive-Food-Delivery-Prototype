import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { SplashScreen } from "./components/SplashScreen";
import { HomeScreen } from "./components/HomeScreen";
import { RestaurantMenuScreen } from "./components/RestaurantMenuScreen";
import { CartScreen } from "./components/CartScreen";
import { CheckoutScreen } from "./components/CheckoutScreen";
import { OrderConfirmationScreen } from "./components/OrderConfirmationScreen";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: SplashScreen },
      { path: "home", Component: HomeScreen },
      { path: "restaurant/:id", Component: RestaurantMenuScreen },
      { path: "cart", Component: CartScreen },
      { path: "checkout", Component: CheckoutScreen },
      { path: "confirmation", Component: OrderConfirmationScreen },
    ],
  },
]);
