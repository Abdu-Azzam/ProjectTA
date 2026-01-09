import React from "react";

const TransactionTable = ({ transactions }) => {
  return (
    <div className="table-container">
      <table className="custom-table">
        <thead>
          <tr>
            <th>Tanggal</th>
            <th>Keterangan</th>
            <th>Jenis</th>
            <th>Jumlah (Rp)</th>
          </tr>
        </thead>
        <tbody>
          {transactions.length === 0 ? (
            <tr>
              <td colSpan="4" style={{ textAlign: "center", padding: "15px" }}>
                Belum ada data transaksi
              </td>
            </tr>
          ) : (
            transactions.map((item, index) => (
              <tr key={index}>
                <td>{item.date}</td>
                <td>{item.description}</td>
                <td className={item.type === "pemasukan" ? "text-income" : "text-expense"}>{item.type}</td>
                <td>Rp {item.amount.toLocaleString("id-ID")}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionTable;
