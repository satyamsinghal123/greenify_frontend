import React, { useState } from "react";
import "../Loginpage/Loginpage.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Loginpage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:8080/login", {
        email,
        password,
      });

      console.log(response.data); // 🔍 For debugging

      if (response.data.token) {
        sessionStorage.setItem("token", response.data.token);
        alert("Login successful!");
        navigate("/profile"); // ✅ Redirect after login
      } else {
        alert(response.data.message || "Login failed!");
      }

      setEmail("");
      setPassword("");
    } catch (err) {
      console.error(err);
      alert("Error during login!");
    }
  };

  return (
    <div className="login-container">
      <h1 className="brand-title">Greenify</h1>

      <div className="login-box">
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-btn">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Loginpage;
