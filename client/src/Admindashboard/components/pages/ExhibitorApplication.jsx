import React, { useEffect, useState } from "react";
import axios from "axios";


const ExhibitorApplication = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all applications
  useEffect(() => {
    axios
      .get("http://localhost:2000/api/exhibitors/applications")
      .then((res) => {
        setApplications(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching applications:", err);
        setLoading(false);
      });
  }, []);

  // Update status
 const updateStatus = async (id, status) => {
  try {
    await axios.put(`http://localhost:2000/api/exhibitors/applications/${id}/status`, { status });

    if (status === "rejected") {
      // Remove rejected application from the list
      setApplications((prev) => prev.filter((app) => app._id !== id));
    } else {
      // Update approved application status
      setApplications((prev) =>
        prev.map((app) => (app._id === id ? { ...app, status } : app))
      );
    }
  } catch (err) {
    console.error("Error updating status:", err);
    alert("Failed to update status");
  }
};

  if (loading) return <p>Loading applications...</p>;


return (
  <div className="p-6">
    <h1 className="text-2xl font-bold mb-6">Exhibitor Applications</h1>
    <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-3 gap-6">
      {applications
      .filter((app) => app.status !== "rejected")
      .map((app) => (
        <div
          key={app._id}
          className="bg-white shadow-lg rounded-lg p-4 flex flex-col justify-between hover:shadow-xl transition-shadow duration-300"
        >
        <div className="mb-4">
  <h2 className="text-lg font-bold mb-1">{app.exhibitor?.name || 'N/A'}</h2>
  <p className="text-blue-500 text-lg mb-2">{app.exhibitor?.email || 'N/A'}</p>

  <p className="text-gray-700 text-lg mb-2">
    <span className="font-semibold">Expo:</span>
    <span className="ml-2">{app.expo?.title || 'N/A'}</span>
  </p>

  <p className="text-gray-700 text-lg mb-2">
    <span className="font-semibold">Company:</span>
    <span className="ml-2">{app.companyDetails || 'N/A'}</span>
  </p>

  <p className="text-gray-700 text-lg mb-2">
    <span className="font-semibold">Products:</span>
    <span className="ml-2">{app.products || 'N/A'}</span>
  </p>

  <p className="text-gray-700 text-lg mb-2">
    <span className="font-semibold">Documents:</span>
    <span className="ml-2">{app.documents || 'N/A'}</span>
  </p>
</div>

<div className="flex gap-2 mt-4">
  {app.status === "pending" && (
    <>
      <button
        onClick={() => updateStatus(app._id, "approved")}
        className="flex-1 px-3 py-2 rounded btn btn-lg bg-green-600 text-white hover:bg-green-700 transition-colors duration-200"
      >
        Approve
      </button>
      <button
        onClick={() => updateStatus(app._id, "rejected")}
        className="flex-1 px-3 py-2 rounded btn btn-lg  bg-red-600 text-white hover:bg-red-700 transition-colors duration-200"
      >
        Reject
      </button>
    </>
  )}

  {app.status === "approved" && (
    <button className="flex-1 px-3 py-2 rounded btn btn-lg bg-green-600 text-white cursor-not-allowed ">
      Approved
    </button>
  )}

  {app.status === "rejected" && (
    <button className="flex-1 px-3 py-2 rounded bg-red-600 btn btn-lg text-white cursor-not-allowed">
      Rejected
    </button>
  )}
</div>

         
        </div>
      ))}
    </div>
  </div>
);



}


export default ExhibitorApplication
