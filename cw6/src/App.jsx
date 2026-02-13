import { Outlet } from "react-router-dom";
import Header from "./components/header";
import "./App.css";

export default function App() {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
}
