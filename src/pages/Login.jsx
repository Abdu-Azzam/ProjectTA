import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (username === "admin" && password === "123") {
      login();
      navigate("/pemasukan");
    } else {
      alert("Username atau password salah");
    }
  };

  return (
    <div className="container">
      <h1 style={{ textAlign: "center" }}>Selamat Datang Admin</h1>

      <form className="form-box" onSubmit={handleSubmit}>
        <h2 style={{ textAlign: "center" }}>Login</h2>
        <label>Username</label>
        <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} />

        <label>Password</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />

        <button type="submit">Masuk</button>
      </form>
    </div>
  );
}
