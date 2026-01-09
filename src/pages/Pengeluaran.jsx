import { useState } from "react";
import { useTransactions } from "../context/TransactionContext";

export default function Pengeluaran() {
  const { addTransaction } = useTransactions();
  const [form, setForm] = useState({
    description: "",
    amount: "",
    date: "",
  });

  const submit = (e) => {
    e.preventDefault();
    addTransaction({ ...form, type: "pengeluaran" });
    setForm({ description: "", amount: "", date: "" });
  };

  return (
    <div>
      <h1>Pengeluaran</h1>

      <form className="form-box" onSubmit={submit}>
        <label>Deskripsi</label>
        <input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />

        <label>Jumlah</label>
        <input type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} />

        <label>Tanggal</label>
        <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />

        <button>Simpan Pengeluaran</button>
      </form>
    </div>
  );
}
