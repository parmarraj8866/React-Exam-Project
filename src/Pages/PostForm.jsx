import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { addBlog, updateBlog } from "../Features/BlogSlice";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";

export default function BlogForm() {
  const { register, handleSubmit, reset, watch } = useForm();
  const dispatch = useDispatch();

  const { id } = useParams();
  const { blogList } = useSelector((state) => state);
  const redirect = useNavigate();

  const category = watch("category");

  const sameCategory = blogList.find((ele) => ele.category === category);
  const singleData = blogList.find((ele) => ele.id == id);

  function addData(data) {
    if (!id && !sameCategory) {
      dispatch(addBlog(data));
      Swal.fire({
        title: "Blog Added Successfully!",
        icon: "success",
      });
      reset();
      redirect("/bloglist");
    } else if (id) {
      dispatch(updateBlog(data));
      Swal.fire({
        title: "Blog Updated Successfully!",
        icon: "success",
      });
      redirect("/bloglist");
    } else {
      Swal.fire({
        title: "Blog Already Exists!",
        icon: "error",
      });
    }
  }

  useEffect(() => {
    reset(singleData);
  }, [singleData, reset]);

  return (
    <div
      className="container mt-5 p-5 rounded-3"
      style={{
        backgroundColor: "#d7dce1ff",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        maxWidth: "600px",
      }}
    >
      <h2 className="text-center text-primary mb-4">
        {id ? "Update Blog" : "Add Blog"}
      </h2>

      <form onSubmit={handleSubmit(addData)}>
        <div className="mb-3">
          <label className="form-label fw-semibold">Blog Title</label>
          <input
            type="text"
            placeholder="Enter Title..."
            {...register("title", { required: true })}
            className="form-control border-secondary"
          />
        </div>

        <div className="mb-3">
          <label className="form-label fw-semibold">Category</label>
          <input
            type="text"
            placeholder="Enter Category..."
            {...register("category", { required: true })}
            className="form-control border-secondary"
          />
        </div>

        <div className="mb-3">
          <label className="form-label fw-semibold">Description</label>
          <textarea
            placeholder="Enter blog description..."
            {...register("description", { required: true })}
            className="form-control border-secondary"
            rows={4}
          ></textarea>
        </div>

        <div className="mb-3">
          <label className="form-label fw-semibold">Image URL</label>
          <input
            type="text"
            placeholder="Enter Image URL..."
            {...register("image")}
            className="form-control border-secondary"
          />
        </div>

        <div className="text-center mt-4">
          <button type="submit" className="btn btn-success px-4">
            {id ? "Update" : "Submit"}
          </button>
        </div>
      </form>
    </div>
  );
}
