import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Layout/Navbar";
import LoginForm from "./Layout/LoginForm";
import BlogForm from "./Pages/PostForm";
import BlogList from "./Pages/PostList";
import RegisterForm from "./Layout/RegisterForm";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/blogForm"
          element={
            <>
              <Navbar /> <BlogForm />
            </>
          }
        />
        <Route
          path="/bloglist"
          element={
            <>
              <Navbar /> <BlogList />
            </>
          }
        />
        <Route
          path="/update/:id"
          element={
            <>
              <Navbar /> <BlogForm />
            </>
          }
        />
        <Route path="/" element={<LoginForm />} />
        <Route path="/" element={<RegisterForm />} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/register" element={<RegisterForm />} />
      </Routes>
    </BrowserRouter>
  );
}