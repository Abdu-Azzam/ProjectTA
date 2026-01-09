import { useState } from "react";
import { useTransactions } from "../context/TransactionContext";

const menuMakanan = [
  { nama: "Pancong Coklat", harga: 10000 },
  { nama: "Pancong Oreo", harga: 12000 },
  { nama: "Pancong Strawbery", harga: 12000 },
  { nama: "Es Teh", harga: 5000 },
];

export default function Pemasukan() {
  const { addTransaction } = useTransactions();
  const [menu, setMenu] = useState(menuMakanan[0]);
  const [qty, setQty] = useState(1);
  const [date, setDate] = useState("");

  const total = menu.harga * qty;

  const submit = (e) => {
    e.preventDefault();
    addTransaction({
      type: "pemasukan",
      description: `${menu.nama} x${qty}`,
      amount: total,
      date,
    });
    setQty(1);
  };

  return (
    <div>
      <h1>Pemasukan</h1>

      <form className="form-box" onSubmit={submit}>
        <label>Menu Makanan</label>
        <select onChange={(e) => setMenu(menuMakanan[e.target.value])}>
          {menuMakanan.map((m, i) => (
            <option key={i} value={i}>
              {m.nama} - Rp {m.harga}
            </option>
          ))}
        </select>

        <label>Jumlah</label>
        <input type="number" value={qty} min="1" onChange={(e) => setQty(e.target.value)} />

        <label>Tanggal</label>
        <input type="date" onChange={(e) => setDate(e.target.value)} />

        <h3>Total: Rp {total}</h3>

        <button>Simpan Pemasukan</button>
      </form>
    </div>
  );
}
