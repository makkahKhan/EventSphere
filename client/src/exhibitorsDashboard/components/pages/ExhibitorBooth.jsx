import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const ExhibitorBooth = () => {
  const [booths, setBooths] = useState([]);
  const [myBooth, setMyBooth] = useState(null);
  const [expoList, setExpoList] = useState([]);
  const userId = localStorage.getItem("userId"); // Logged-in exhibitor

  useEffect(() => {
    const fetchData = async () => {
      try {
        // 1️⃣ Fetch all expos
        const expoRes = await axios.get("http://localhost:2000/api/expos");
        setExpoList(expoRes.data);

        // 2️⃣ Fetch all available booths
        const boothRes = await axios.get("http://localhost:2000/api/booths/all");
        setBooths(boothRes.data);


        
        // 3️⃣ Fetch booth assigned to this user
        try {
          const myBoothRes = await axios.get(`http://localhost:2000/api/booths/my/${userId}`);
          setMyBooth(myBoothRes.data);
        } catch (err) {
          // No booth assigned
          setMyBooth(null);
        }

      } catch (err) {
        console.error("Error fetching data:", err);
      }
    };

    fetchData();
  }, [userId]);

  // Group booths by expo and filter only available
  const boothsByExpo = expoList.map(expo => ({
    expo,
    booths: booths.filter(b => b.expo?._id === expo._id && b.status === "available")
  }));

  return (
    <div className="p-6">
      <div>
         <Link to="/exhibitorsDashboard/addApplication">
           <button className="btn btn-lg mb-3 bg-amber-500 text-white rounded-lg">
         Apply for Booth
        </button>
         </Link>
      
      </div>
      <h2 className="text-2xl font-bold mb-6">Booth Management</h2>

      {/* Floor Plan Section */}
      <div className="mb-10">
        <h3 className="text-xl font-semibold mb-4">Available Booths / Floor Plan</h3>

        <div className="grid lg:grid-cols-3 sm:grid-cols-2 md:grid-cols-2 gap-6">
          {boothsByExpo.map(({ expo, booths }) =>
            booths.map(booth => {
              const isMyBooth = myBooth?._id === booth._id;
              return (
                <div
                  key={booth._id}
                  className={`shadow-lg rounded-2xl p-6 text-center ${
                    isMyBooth ? "bg-blue-200" : "bg-green-600 text-white"
                  }`}
                >
                  <h4 className="text-lg font-semibold mb-2">{expo.title}</h4>
                  <p className="font-semibold mb-2">Booth: {booth.boothNumber}</p>
                  <p className="mb-2">Location: {booth.location}</p>
                  <p className="mb-2">Status: {booth.status}</p>
                  {booth.exhibitor && <p className="mb-2">Exhibitor: {booth.exhibitor.name}</p>}
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* My Assigned Booth Section */}
      <div className="mt-10">
        <h3 className="text-xl font-semibold mb-4">My Assigned Booth</h3>
        {myBooth ? (
          <div className="shadow-lg rounded-2xl p-6 bg-blue-100 w-full md:w-1/2 text-center">
            <p className="font-semibold mb-2">Booth: {myBooth.boothNumber}</p>
            <p className="mb-2">Location: {myBooth.location}</p>
            <p className="mb-2">Status: {myBooth.status}</p>
            <p className="mb-2">
              Expo: {myBooth.expo?.title || "Unknown Expo"}
            </p>
          </div>
        ) : (
          <p className="italic text-gray-500">You have no booth assigned yet.</p>
        )}
      </div>
    </div>
  );
};

export default ExhibitorBooth;
