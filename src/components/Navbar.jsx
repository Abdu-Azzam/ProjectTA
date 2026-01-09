import { Link } from "react-router-dom";

const Navbar = () => (
  <nav className="bg-gray-800 text-white p-4 flex gap-6">
    <Link to="/">Dashboard</Link>
    <Link to="/add">Tambah Transaksi</Link>
    <Link to="/history">Histori</Link>
  </nav>
);

export default Navbar;
