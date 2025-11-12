import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { auth } from "../../firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import Swal from "sweetalert2";

export default function RegisterForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  let redirect = useNavigate();

  async function register(e) {
    try {
      e.preventDefault();
      await createUserWithEmailAndPassword(auth, email, password);
      redirect("/bloglist");
      Swal.fire({
        title: "User Registered Successfully!",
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
        <h2 className="text-center mb-4 text-success fw-bold">Register Form</h2>

        <form onSubmit={register}>
          <div className="mb-3">
            <label className="form-label fw-semibold text-secondary">Username</label>
            <input
              type="text"
              placeholder="Enter Username"
              className="form-control border-success shadow-sm"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold text-secondary">Email</label>
            <input
              type="email"
              placeholder="Enter Email"
              onChange={(e) => setEmail(e.target.value)}
              className="form-control border-success shadow-sm"
              required
            />
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold text-secondary">Password</label>
            <input
              type="password"
              placeholder="Enter Password"
              className="form-control border-success shadow-sm"
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="d-grid mb-3">
            <button className="btn btn-success btn-lg shadow-sm">Register</button>
          </div>

          <p className="text-center text-muted">
            Already have an account?{" "}
            <NavLink to="/login" className="text-success fw-semibold">
              Login
            </NavLink>
          </p>
        </form>
      </div>
    </div>
  );
}
