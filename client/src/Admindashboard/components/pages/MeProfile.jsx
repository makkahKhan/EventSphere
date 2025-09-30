import React, { useState, useEffect } from "react";
import axios from "axios";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const MeProfile = () => {
  const userId = localStorage.getItem("userId"); // Get logged-in user ID
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({});
  const [editing, setEditing] = useState(false);

  // Fetch user profile on mount
  useEffect(() => {
    if (!userId) return;
    axios
      .get(`http://localhost:2000/user/${userId}`)
      .then((res) => {
        setUser(res.data);
        setFormData(res.data);
      })
      .catch((err) => console.error("Error fetching user:", err));
  }, [userId]);

  // Handle input changes in edit mode
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Update profile API call
  const handleUpdate = async () => {
    try {
      const data = new FormData();
      data.append("name", formData.name);
      data.append("email", formData.email);
      data.append("contactNumber", formData.contactNumber);
      data.append("description", formData.description);
      data.append("address", formData.address);
      if (formData.logo) data.append("logo", formData.logo);

      const res = await axios.put(
        `http://localhost:2000/updateProfile/${userId}`,
        data,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      setUser(res.data.user);
      setEditing(false);
      toast.success("profile update successfully")

    } 
    catch (err) {
      if (err.response && err.response.data?.message) {
      toast.error(err.response.data.message, {
        position: "top-center", // <--- toast in center
      });
    } else {
      toast.error("Failed to update profile", {
        position: "top-center",
      });
    }
  }
  };

  if (!user) return <p className="text-center mt-10">Loading profile...</p>;

  return (
<div className="min-h-screen bg-gradient-to-r from-gray-200 via-yellow-600 to-gray-200 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-xl w-full max-w-4xl overflow-hidden md:flex">
        <ToastContainer position="top-right" autoClose={3000} />
        
        <div className="bg-black p-8 flex flex-col items-center justify-center md:w-1/3 text-white">
          <img
                src={user?.logo ? `http://localhost:2000/uploads/${user.logo}` : "/defaultUser.png"}
            alt="User Logo"
            className="w-40 h-40 mx-auto rounded-full object-cover mb-4"
          />
          <h2 className="text-2xl font-bold">{user.name}</h2>
          <p className="mt-1 text-[22px]">{user.role}</p>
        </div>

        {/* Right Content - Details */}
        <div className="p-8 md:w-2/3">
          {!editing ? (
            <>
              <h3 className="text-xl font-semibold text-gray-700 mb-7 text-[28px]">Profile Detail's</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-500 font-semibold text-[22px]">Email</p>
                  <p className="text-gray-800 text-[18px] mt-2">{user.email}</p>
                </div>
                <div>
                  <p className="text-gray-500 font-semibold text-[22px]">Description</p>
                  <p className="text-gray-800 text-[18px] mt-2">{user.description}</p>
                </div>
                <div>
                  <p className="text-gray-500 font-semibold text-[22px]">Address</p>
                  <p className="text-gray-800 text-[18px] mt-2">{user.address}</p>
                </div>
                <div>
                  <p className="text-gray-500 font-semibold text-[20px]">Contact Number</p>
                  <p className="text-gray-800 text-[18px] mt-2">{user.contactNumber}</p>
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => setEditing(true)}
                  className="bg-amber-500 text-white px-6 py-2 btn btn-lg rounded-full hover:bg-neutral transition"
                >
                  Edit Profile
                </button>
              </div>
            </>
          ) : (
            <>
              <h3 className="text-xl font-semibold text-gray-700 mb-4">Edit Profile</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Name"
                  className="border border-gray-300 p-2 rounded w-full"
                />
              
                <input
                  type="text"
                  name="contactNumber"
                  value={formData.contactNumber}
                  onChange={handleChange}
                  placeholder="Contact Number"
                  className="border border-gray-300 p-2 rounded w-full"
                />
                <input
                  type="text"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Description"
                  className="border border-gray-300 p-2 rounded w-full"
                />
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Address"
                  className="border border-gray-300 p-2 rounded w-full"
                />
                <div className="col-span-full">
                  <label className="block mb-1 font-medium text-gray-800">Profile Image</label>
                  <input
                    type="file"
                    name="logo"
                    onChange={(e) => setFormData({ ...formData, logo: e.target.files[0] })}
                    className="border border-gray-300 p-2 rounded w-full"
                  />
                </div>
              </div>

              <div className="mt-6 flex justify-end space-x-4">
                <button
                  onClick={handleUpdate}
                  className="bg-neutral text-white px-10 py-7 btn btn-lg text-lg rounded-full hover:bg-amber-500 transition"
                >
                  Save
                </button>
                <button
                  onClick={() => setEditing(false)}
                  className="bg-amber-500 text-white px-10 py-7 text-lg btn bnt-lg rounded-full hover:bg-neutral transition"
                >
                  Cancel
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default MeProfile;
