
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const RegisterExhibitor = () => {
  const [exhibitors, setExhibitors] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:2000/exhibitors")
      .then((res) => {
        if (res.data.status) {
          setExhibitors(res.data.exhibitors);
        }
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
      });
  }, []);

  const filteredExhibitors = exhibitors.filter(
    (ex) =>
      ex.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ex.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="px-4 py-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">Register Exhibitors</h1>

      {/* Search Bar */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search by name or email..."
          className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Table version: visible on md+ */}
      <div className="hidden md:block overflow-x-auto rounded-box p-2">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 text-gray-700">
              <th className="p-4 border-b">#</th>
              <th className="p-4 border-b">Name</th>
              <th className="p-4 border-b">Email</th>
              <th className="p-4 border-b">Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredExhibitors.length > 0 ? (
              filteredExhibitors.map((ex, index) => (
                <tr
                  key={ex._id}
                  className="hover:bg-gray-50 transition duration-150"
                >
                  <td className="p-4 border-b">{index + 1}</td>
                  <td className="p-4 border-b font-medium">{ex.name}</td>
                  <td className="p-4 border-b text-gray-600 font-medium">{ex.email}</td>
                  <td className="p-4 border-b text-gray-600">
                    <span className="px-3 py-1 rounded-lg bg-green-600 text-white text-sm cursor-not-allowed pointer-events-none">
                      {ex.status || "Registered"}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center text-gray-500 py-6 italic">
                  No exhibitors found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Card version: visible on small screens */}
    <div className="md:hidden space-y-4 mt-4 ">
  {filteredExhibitors.length > 0 ? (
    filteredExhibitors.map((ex, index) => (
      <div
        key={ex._id}
        className="bg-gray-100 shadow-md rounded-lg p-4 flex flex-col items-center text-center boder border-gray-200"
      >
        <div className="flex justify-between items-center w-full mb-2">
          <span className="font-semibold text-gray-800">{index + 1}.</span>
        
        </div>
        <div className="mb-1">
          <label className="font-medium text-gray-700 text-[20px]">Name:</label>{" "}
          <span className="text-gray-800 text-[20px]">{ex.name}</span>
        </div>
        <div className="mb-1">
          <label className="font-medium text-gray-700 text-[20px]">Email:</label>{" "}
          <span className="text-gray-800 text-[20px]">{ex.email}</span>
        </div>
        {/* Optionally more fields */}
        <div className="mt-4">
          <a
            href="#"
            className="text-sm bg-green-400 text-white px-4 py-3 text-blue-500 badge"
          >
            Register
          </a>
        </div>
      </div>
    ))
  ) : (
    <div className="text-center text-gray-500 py-6 italic">
      No exhibitors found
    </div>
  )}
</div>


    </div>
  );
};

export default RegisterExhibitor;
