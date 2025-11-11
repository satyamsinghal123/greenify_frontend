import React, { useState } from "react";
import "../Signuppage/Signuppage.css";
import axios from "axios";
import {useNavigate} from "react-router-dom"

function Signuppage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


   const navigate = useNavigate();



  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:8080/signup", {
        name,
        email,
        password,
      });

      console.log(response.data); // 🔍 To check what backend returns

      // ✅ Store token in sessionStorage
      if (response.data.token) {
        sessionStorage.setItem("token", response.data.token);
        alert("Signup successful!");
        navigate("/profile");
      } else {
        alert("Signup failed!");
      }

      // Clear input fields
      setName("");
      setEmail("");
      setPassword("");
    } catch (err) {
      console.error(err);
      alert("Error during signup!");
    }
  };

  return (
    <div className="signup-container">
      <h1 className="signup-title">Sign Up</h1>
      <form className="signup-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email address"
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
}

export default Signuppage;
