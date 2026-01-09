import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Pemasukan from "./pages/Pemasukan";
import Pengeluaran from "./pages/Pengeluaran";
import History from "./pages/History";
import Login from "./pages/Login";
import ProtectedRoute from "./pages/ProtectedRoute";

import { TransactionProvider } from "./context/TransactionContext";
import { AuthProvider, AuthContext } from "./context/AuthContext";
import { useContext } from "react";

import "./styles/main.css";

function Navbar() {
  const { isLogin, logout } = useContext(AuthContext);

  if (!isLogin) return null;

  return (
    <div className="navbar">
      <div>💰 Arus Kas</div>
      <div>
        <Link to="/pemasukan">Pemasukan</Link>
        <Link to="/pengeluaran">Pengeluaran</Link>
        <Link to="/history">History</Link>
        <a href="#" onClick={logout}>
          Logout
        </a>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <TransactionProvider>
        <BrowserRouter>
          <Navbar />

          <div className="container">
            <Routes>
              <Route path="/login" element={<Login />} />

              <Route
                path="/"
                element={
                  <ProtectedRoute>
                    <Pemasukan />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/pemasukan"
                element={
                  <ProtectedRoute>
                    <Pemasukan />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/pengeluaran"
                element={
                  <ProtectedRoute>
                    <Pengeluaran />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/history"
                element={
                  <ProtectedRoute>
                    <History />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </div>
        </BrowserRouter>
      </TransactionProvider>
    </AuthProvider>
  );
}
