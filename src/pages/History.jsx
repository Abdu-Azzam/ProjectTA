import { useTransactions } from "../context/TransactionContext";
import ChartFilter from "../components/ChartFilter";

export default function History() {
  const { transactions } = useTransactions();

  const totalPemasukan = transactions.filter((t) => t.type === "pemasukan").reduce((sum, t) => sum + Number(t.amount), 0);

  const totalPengeluaran = transactions.filter((t) => t.type === "pengeluaran").reduce((sum, t) => sum + Number(t.amount), 0);

  const hasil = totalPemasukan - totalPengeluaran;

  return (
    <div className="container">
      <h1>Riwayat Transaksi</h1>

      {/* ===== RINGKASAN KEUANGAN ===== */}
      <div className="summary-box">
        <div className="summary-card pemasukan">
          <h3>Total Pemasukan</h3>
          <p>Rp {totalPemasukan}</p>
        </div>

        <div className="summary-card pengeluaran">
          <h3>Total Pengeluaran</h3>
          <p>Rp {totalPengeluaran}</p>
        </div>

        <div className={`summary-card ${hasil >= 0 ? "untung" : "rugi"}`}>
          <h3>{hasil >= 0 ? "Keuntungan" : "Kerugian"}</h3>
          <p>Rp {Math.abs(hasil)}</p>
        </div>
      </div>

      {/* ===== GRAFIK ===== */}
      <ChartFilter transactions={transactions} />

      {/* ===== TABEL RIWAYAT ===== */}
      <table className="cash-table">
        <thead>
          <tr>
            <th>Tanggal</th>
            <th>Jenis</th>
            <th>Deskripsi</th>
            <th>Jumlah</th>
          </tr>
        </thead>
        <tbody>
          {transactions.length === 0 ? (
            <tr>
              <td colSpan="4" style={{ textAlign: "center", padding: 20 }}>
                Belum ada transaksi
              </td>
            </tr>
          ) : (
            transactions.map((t, i) => (
              <tr key={i}>
                <td>{t.date}</td>
                <td>{t.type}</td>
                <td>{t.description}</td>
                <td
                  style={{
                    color: t.type === "pemasukan" ? "lightgreen" : "salmon",
                    fontWeight: "bold",
                  }}
                >
                  Rp {t.amount}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
