import { useState } from "react";
import axios from "axios";

function Login({ onLogin, onBack }) {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/accounts/login/",
        formData
      );

      console.log("Login Response:", response.data);

      localStorage.setItem("access_token", response.data.access);
      localStorage.setItem("refresh_token", response.data.refresh);

      onLogin(formData.username);

    } catch (error) {
      console.error("Login Error:", error.response?.data);

      setError("Invalid username or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">

      <button
        className="back-button"
        onClick={onBack}
      >
        ← Back to Shop
      </button>

      <div className="register-container">

        <h2>Welcome Back</h2>

        <p style={{ marginBottom: "25px", color: "#777" }}>
          Login to your ShopEasy account
        </p>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        {error && (
          <p className="error-message">
            {error}
          </p>
        )}

      </div>

    </div>
  );
}

export default Login;