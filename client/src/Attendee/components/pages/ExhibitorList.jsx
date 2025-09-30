import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { Search, User, Mail } from "lucide-react"; // ✅ icons

const ExhibitorList = () => {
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
    <div className="min-h-screen bg-gradient-to-r from-gray-200 via-yellow-600 to-gray-200 p-6 sm:p-10 pt-24">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-xl p-6 sm:p-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 text-center sm:text-left">
          Exhibitors Directory
        </h1>

        {/* Search Bar */}
        <div className="relative mb-6">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-500" />
          </div>
          <input
            type="text"
            placeholder="Search by name or email..."
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-yellow-400 
                       focus:ring-2 focus:ring-yellow-500 focus:outline-none 
                       backdrop-blur-md shadow-lg placeholder-gray-600 text-gray-800"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* ✅ Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-yellow-500 border-b text-sm sm:text-base">
                <th className="p-3 sm:p-4">Name</th>
                <th className="p-3 sm:p-4">Email</th>
                <th className="p-3 sm:p-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredExhibitors.length > 0 ? (
                filteredExhibitors.map((ex) => (
                  <tr
                    key={ex._id}
                    className="hover:bg-gray-50 transition duration-150 text-sm sm:text-base"
                  >
                    <td className="p-3 sm:p-4 font-medium  gap-2">                      {ex.name}
                    </td>
                    <td className="p-3 sm:p-4 text-gray-600 ">
                      {ex.email}
                    </td>
                    <td className="p-3 sm:p-4">
                      <Link
                        to={`/exhibitor/${ex._id}`}
                        className="inline-block px-4 py-2 bg-neutral text-white rounded-lg 
                                   hover:bg-amber-500 hover:text-black transition-all duration-200 text-sm sm:text-base"
                      >
                        See Profile
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="3"
                    className="text-center text-gray-500 py-6 italic"
                  >
                    No exhibitors found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile Card View */}
        <div className="grid gap-4 md:hidden">
          {filteredExhibitors.length > 0 ? (
            filteredExhibitors.map((ex, index) => (
              <div
                key={ex._id}
                className="border border-gray-200  rounded-xl p-6 shadow-sm bg-gray-50 flex flex-col items-center text-center"
              >
                <h2 className="text-lg font-semibold flex items-center gap-2 justify-center">
                  <User className="h-5 w-5 text-gray-600" />
                  {ex.name}
                </h2>
                <p className="text-gray-600 flex items-center gap-2 text-sm mt-2 justify-center">
                  <Mail className="h-4 w-4 text-gray-400" />
                  {ex.email}
                </p>
                <Link
                  to={`/exhibitor/${ex._id}`}
                  className="flex mt-4 block w-full btn btn-lg text-center px-4 py-2 bg-neutral text-white rounded-lg 
                             hover:bg-amber-500 hover:text-black transition-all duration-200 text-sm"
                >
                  See Profile
                </Link>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500 py-6 italic">
              No exhibitors found
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExhibitorList;
