import { signInWithEmailAndPassword } from "firebase/auth";
import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { auth } from "../../firebase";
import Swal from "sweetalert2";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  let redirect = useNavigate();

  async function login(e) {
    try {
      e.preventDefault();
      await signInWithEmailAndPassword(auth, email, password);
      redirect("/bloglist");
      Swal.fire({
        title: "User Login Successfully!",
        icon: "success",
      });
    } catch {
      alert("Error");
    }
  }

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100 bg-light"
      style={{
        background: "linear-gradient(135deg, #e0f7fa, #ffffff)",
      }}
    >
      <div className="p-5 rounded-4 shadow-lg bg-white" style={{ width: "400px" }}>
        <h2 className="text-center mb-4 text-success fw-bold">Login Form</h2>

        <form onSubmit={login}>
          <div className="mb-3">
            <label className="form-label fw-semibold text-secondary">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="form-control border-success shadow-sm"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold text-secondary">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              className="form-control border-success shadow-sm"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="d-grid mb-3">
            <button className="btn btn-success btn-lg shadow-sm">Login</button>
          </div>

          <p className="text-center text-muted">
            Don’t have an account?{" "}
            <NavLink to="/register" className="text-success fw-semibold">
              Register
            </NavLink>
          </p>
        </form>
      </div>
    </div>
  );
}
