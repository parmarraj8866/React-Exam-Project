import { deleteUser } from "firebase/auth";
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { auth } from "../../firebase";
import Swal from "sweetalert2";

export default function Navbar() {
  let redirect = useNavigate();
  async function logout() {
    try {
      await deleteUser(auth.currentUser);
      redirect("/");
      Swal.fire({
        title: "Logout Successfully!",
        icon: "success",
      });
    } catch {
      alert("Error");
    }
  }
  return (
    <div
      className="d-flex justify-content-between px-5 py-2 align-items-center text-white "
      style={{ backgroundColor: "#161641" }}
    >
      <h1>Blog</h1>
      <ul
        className="d-flex gap-4 fs-5 text-white text-decoration-none my-2"
        style={{ listStyle: "none" }}
      >
        <NavLink
          className=" text-decoration-none text-white mt-2"
          to="/bloglist"
        >
          PostList
        </NavLink>

        <NavLink
          className=" text-decoration-none text-white mt-2"
          to="/blogform"
        >
          PostForm
        </NavLink>
        <NavLink onClick={logout} className="btn btn-danger mt-1">
          Logout
        </NavLink>
      </ul>
    </div>
  );
}