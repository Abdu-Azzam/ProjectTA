import { useTransactions } from "../context/TransactionContext";

export default function Dashboard() {
  const { transactions } = useTransactions();

  const pemasukan = transactions.filter((t) => t.type === "pemasukan");
  const pengeluaran = transactions.filter((t) => t.type === "pengeluaran");

  return (
    <div style={{ padding: 30 }}>
      <h1>Dashboard Arus Kas</h1>

      <h2>Pemasukan</h2>
      <table className="cash-table">
        <thead>
          <tr>
            <th>Tanggal</th>
            <th>Deskripsi</th>
            <th>Jumlah</th>
          </tr>
        </thead>
        <tbody>
          {pemasukan.map((t, i) => (
            <tr key={i}>
              <td>{t.date}</td>
              <td>{t.description}</td>
              <td style={{ color: "lightgreen" }}>+ Rp {t.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 style={{ marginTop: 40 }}>Pengeluaran</h2>
      <table className="cash-table">
        <thead>
          <tr>
            <th>Tanggal</th>
            <th>Deskripsi</th>
            <th>Jumlah</th>
          </tr>
        </thead>
        <tbody>
          {pengeluaran.map((t, i) => (
            <tr key={i}>
              <td>{t.date}</td>
              <td>{t.description}</td>
              <td style={{ color: "salmon" }}>- Rp {t.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
