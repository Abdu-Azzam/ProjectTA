import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function ChartFilter({ transactions }) {
  const pemasukan = transactions.filter((t) => t.type === "pemasukan").reduce((a, b) => a + Number(b.amount), 0);

  const pengeluaran = transactions.filter((t) => t.type === "pengeluaran").reduce((a, b) => a + Number(b.amount), 0);

  const data = [
    { name: "Pemasukan", total: pemasukan },
    { name: "Pengeluaran", total: pengeluaran },
  ];

  return (
    <div className="chart-container">
      <h2>Statistik Keuangan</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="total" fill="#38bdf8" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
