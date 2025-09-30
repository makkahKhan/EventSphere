
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { MapPin, Building } from "lucide-react";

const ExhibitorProfile = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [booth, setBooth] = useState(null);
  const [expo, setExpo] = useState(null);

  useEffect(() => {
    // Fetch user details
    axios
      .get(`http://localhost:2000/user/${id}`)
      .then((res) => setUser(res.data))
      .catch((err) => console.error("Error fetching exhibitor:", err));

    // Fetch assigned booth
    axios
      .get(`http://localhost:2000/api/booths/my/${id}`)
      .then((res) => {
        setBooth(res.data);
        if (res.data?.expo) {
          // Fetch the expo for this booth
          axios
            .get(`http://localhost:2000/api/expos/${res.data.expo}`)
            .then((expoRes) => setExpo(expoRes.data))
            .catch((err) => console.error("Error fetching expo:", err));
        }
      })
      .catch((err) => {
        console.log("No booth assigned or error fetching booth");
        setBooth(null);
      });
  }, [id]);

  if (!user) return <p className="text-center mt-10 text-gray-600">Loading profile...</p>;

  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-200 via-yellow-600 to-gray-200 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-xl w-full max-w-4xl overflow-hidden md:flex">

        {/* Left - Image and Role */}
        <div className="bg-black p-8 flex flex-col items-center justify-center md:w-1/3 text-white">
          <img
            src={user?.logo ? `http://localhost:2000/uploads/${user.logo}` : "/defaultUser.png"}
            alt="User Logo"
            className="w-40 h-40 mx-auto rounded-full object-cover mb-4"
          />
          <h2 className="text-2xl font-bold">{user.name}</h2>
          <p className="mt-1 text-[22px]">{user.role}</p>
        </div>

        {/* Right - Details */}
        <div className="p-8 md:w-2/3">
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

          {/* Booth & Expo Info */}
          {booth ? (
            <div className="mt-6 bg-gray-800 text-white p-4 rounded-lg text-center">
              <h4 className="font-semibold text-lg mb-2">Assigned Booth</h4>
              <p className=" mb-2">  Expo: {booth.expo?.title || "Unknown Expo"}</p>
                <p className=" mb-2">  Location: {booth.expo?.location || "Unknown Expo"}</p>
              <p className=" mb-2"><MapPin className="inline-block mr-1 mb-1" /> {booth.location}</p>
              <p className=" mb-2"> {booth.boothNumber}</p>

              <p className="mb-2">Size: {booth.size}</p>
            </div>
          ) : (
            <p className="mt-6 text-yellow-400 font-semibold">No booth assigned yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExhibitorProfile;
