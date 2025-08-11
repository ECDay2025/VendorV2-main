import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import { useAuth } from "../context/AuthContext"; // ใช้ AuthContext เพื่อตรวจสอบสถานะ
import './Register.css';

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  // ถ้าผู้ใช้ล็อกอินอยู่แล้วให้ไปหน้า Home
  if (currentUser) {
    navigate("/");
  }

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    if (password.length < 6) {
      setError("รหัสผ่านต้องมีความยาวอย่างน้อย 6 ตัวอักษร");
      return;
    }

    setLoading(true);
    const auth = getAuth();

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      navigate("/"); // นำทางไปหน้า Home หลังจากสมัครเสร็จ
    } catch (error) {
      setError("อีเมลหรือรหัสผ่านไม่ถูกต้อง");
    }

    setLoading(false);
  };

  return (
    <div className="register-container">
      <div className="register-box">
        <h1>สมัครสมาชิก</h1>
        <form onSubmit={handleRegister}>
          <div className="input-group">
            <label>อีเมล:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="input-field"
            />
          </div>
          <div className="input-group">
            <label>รหัสผ่าน:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="input-field"
            />
          </div>
          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "กำลังสมัคร..." : "สมัครสมาชิก"}
          </button>
        </form>
        {error && <p className="error-message">{error}</p>}

        <button
          type="button"
          className="back-button"
          onClick={() => navigate("/login")}
        >
          กลับไปหน้าล็อกอิน
        </button>
      </div>
    </div>
  );
}

export default Register;
