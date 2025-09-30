import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const ViewExpoDetails = () => {
  const [expoDetails, setExpoDetails] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const fetchExpoDetails = async () => {
    try {
      const response = await axios.get("http://localhost:2000/api/expos");
      setExpoDetails(response.data);
    } catch (error) {
      console.error("Error fetching expo details:", error);
    }
  };

  useEffect(() => {
    fetchExpoDetails();
  }, []);

  const confirmDelete = (id) => {
    setDeleteId(id);
    setShowModal(true);
  };

  const handleDelete = async () => {
    try {
      await axios.delete(`http://localhost:2000/api/expos/${deleteId}`);
      setShowModal(false);
      setDeleteId(null);
      fetchExpoDetails();
      toast.success("Expo deleted successfully!"); // Toast notification
    } catch (error) {
      console.error("Error deleting expo:", error);
      toast.error("Failed to delete expo!");
    }
  };

 return (
  <div className="rounded-box border border-base-content/5 bg-gray-100 p-4">
    <ToastContainer position="top-right" autoClose={3000} />

    {/* Table - Only show on large screens */}
    <div className="hidden md:block overflow-x-auto">
      <table className="table w-full">
        <thead>
          <tr>
            <th>Id</th>
            <th>Title</th>
            <th>StartDate</th>
            <th>EndDate</th>
            <th>Description</th>
            <th>Location</th>
            <th>Theme</th>
            <th>Image</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {expoDetails.map((expo, idx) => (
            <tr key={expo._id}>
              <th>{idx + 1}</th>
              <td>{expo.title}</td>
              <td>{new Date(expo.startDate).toLocaleDateString()}</td>
              <td>{new Date(expo.endDate).toLocaleDateString()}</td>
              <td>{expo.description}</td>
              <td>{expo.location}</td>
              <td>{expo.theme}</td>
              <td>
                {expo.img ? (
                  <img
                    src={`http://localhost:2000/uploads/${expo.img}`}
                    alt={expo.title}
                    className="w-16 h-16 object-cover rounded-md border"
                  />
                ) : (
                  <span className="text-gray-400">No Image</span>
                )}
              </td>
              <td className="flex gap-2">
                <Link
                  to={`/dashboard/editExpoDetails/${expo._id}`}
                  className="btn bg-amber-500 btn-md hover:bg-black hover:text-white hover:border-0 transition-all duration-300"
                >
                  Update
                </Link>
                <button
                  className="btn btn-neutral btn-md hover:bg-amber-500 hover:border-0 transition-all duration-200 hover:text-black"
                  onClick={() => confirmDelete(expo._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    {/* Card View - Only show on small/medium screens */}
    <div className="grid gap-4 md:hidden">
      {expoDetails.map((expo) => (
        <div
          key={expo._id}
          className="bg-white p-4 rounded-lg shadow border border-gray-200"
        >
          <div className="flex items-center gap-4">
            {expo.img ? (
              <img
                src={`http://localhost:2000/uploads/${expo.img}`}
                alt={expo.title}
                className="w-20 h-20 object-cover rounded-md border"
              />
            ) : (
              <div className="w-20 h-20 flex items-center justify-center text-gray-400 border rounded-md">
                No Image
              </div>
            )}
            <div>
              <h3 className="font-semibold text-lg">{expo.title}</h3>
              <p className="text-sm text-gray-600">{expo.location}</p>
              <p className="text-xs text-gray-500">
                {new Date(expo.startDate).toLocaleDateString()} -{" "}
                {new Date(expo.endDate).toLocaleDateString()}
              </p>
            </div>
          </div>

          <p className="mt-2 text-sm text-gray-700">{expo.description}</p>
          <p className="text-sm font-medium mt-1">Theme: {expo.theme}</p>

          <div className="mt-3 flex gap-2">
            <Link
              to={`/dashboard/editExpoDetails/${expo._id}`}
              className="btn bg-amber-500 btn-sm hover:bg-black hover:text-white hover:border-0 transition-all duration-300"
            >
              Update
            </Link>
            <button
              className="btn btn-neutral btn-sm hover:bg-amber-500 hover:border-0 transition-all duration-200 hover:text-black"
              onClick={() => confirmDelete(expo._id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>

    {/* Delete Confirmation Modal */}
    {showModal && (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
        <div className="bg-white p-6 rounded-lg shadow-lg w-96">
          <h3 className="text-lg font-semibold mb-4">Confirm Delete</h3>
          <p className="mb-4">Are you sure you want to delete this expo?</p>
          <div className="flex justify-end gap-3">
            <button
              className="btn btn-sm bg-gray-300"
              onClick={() => setShowModal(false)}
            >
              Cancel
            </button>
            <button
              className="btn btn-sm bg-red-500 text-white"
              onClick={handleDelete}
            >
              Yes, Delete
            </button>
          </div>
        </div>
      </div>
    )}
  </div>
);

};

export default ViewExpoDetails;
