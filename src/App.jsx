import { Outlet } from "react-router";
import Footer from "./component/Footer";
import Header from "./component/Header";
import "./index.css";

export default function App() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}
