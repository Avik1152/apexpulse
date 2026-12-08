// import { Fragment } from "react";
import HomePage from "./pages/HomePage";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import DashboardPage from "./pages/DashboardPage";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import styles from "./css/App.module.css";

function App() {
  return (
    <BrowserRouter>
      <div className={styles.appRoot}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/dashboard" element={<DashboardPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
