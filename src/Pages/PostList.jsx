import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteBlog, viewBlog } from "../Features/BlogSlice";
import { FaPen, FaTrash } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import Swal from "sweetalert2";

export default function BlogList() {
  let dispatch = useDispatch();
  let { blogList } = useSelector((state) => state);

  const [sorting, setSorting] = useState("");
  const [filterData, setfilterData] = useState([]);

  useEffect(() => {
    dispatch(viewBlog());
  }, []);

  useEffect(() => {
    setfilterData(blogList);
  }, []);

  function searchKey(key) {
    console.log(key);
    let data = blogList.filter((ele) =>
      ele.title.toLowerCase().includes(key.toLowerCase())
    );
    setfilterData(data);
  }

  useEffect(() => {
    let data = [...blogList];

    if (
      sorting &&
      sorting != "A-Z" &&
      sorting != "Z-A" &&
      sorting != "Asc" &&
      sorting != "Dec"
    ) {
      data = blogList.filter((ele) => {
        return ele.category.toLowerCase() == sorting.toLowerCase();
      });
    }

    if (sorting == "all") {
      data = [...blogList];
    }

    if (sorting == "Asc" || sorting == "A-Z") {
      data.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sorting == "Dec" || sorting == "Z-A") {
      data.sort((a, b) => b.title.localeCompare(a.title));
    }

    setfilterData(data);
  }, [sorting, blogList]);

  async function trash(id) {
    Swal.fire({
      title: "Delete This Blog?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Delete",
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: "Deleted!",
          icon: "success",
        })
       dispatch(deleteBlog(id));
      }
    });
  }

  return (
    <div className="">
      <div className="d-flex justify-content-evenly  gap-2 mt-5 align-items-center">
        <input
          className="form-control w-25 border-success"
          type="text"
          placeholder="Search Blog Name..."
          onChange={(e) => searchKey(e.target.value)}
        />
        <select
          className="form-select w-25 border-success"
          onChange={(e) => setSorting(e.target.value)}
        >
          <option selected value="sorting" disabled>
            --Sorting--
          </option>
          <optgroup label="A-Z to Z-A (Sort)">
            <option value="A-Z">A-Z</option>
            <option value="Z-A">Z-A</option>
          </optgroup>
          <optgroup label="Asc-Dec (Sort)">
            <option value="Asc">ASC</option>
            <option value="Dec">DEC</option>
          </optgroup>
        </select>
        <select
          className="form-select w-25 border-success"
          onChange={(e) => setSorting(e.target.value)}
        >
          <option selected defaultValue="category">
            --Select Category--
          </option>
          <option value="all">All Category</option>
          {blogList.map((ele, index) => {
            return (
              <option key={index} value={`${ele.category}`}>
                {ele.category}
              </option>
            );
          })}
        </select>
      </div>

      <div className="d-flex mx-5 justify-content-center flex-wrap gap-5 mt-5">
        {filterData.map((ele, index) => {
          return (
            <>
              <div className="card p-2" key={index}>
                <img src={ele.image} alt="no Image" />
                <h5>Category : {ele.category}</h5>
                <h5>Titile : {ele.title}</h5>
                <div className="d-flex gap-2">
                  <button
                    onClick={() => trash(ele.id)}
                    className="btn btn-danger"
                  >
                    <FaTrash />
                  </button>
                  <NavLink to={`/update/${ele.id}`} className="btn btn-warning">
                    <FaPen />
                  </NavLink>
                </div>
              </div>
            </>
          );
        })}
      </div>
    </div>
  );
}