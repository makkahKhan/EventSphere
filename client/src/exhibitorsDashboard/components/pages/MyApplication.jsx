// src/pages/MyApplications.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";

const MyApplications = () => {
  const [applications, setApplications] = useState([]);
  const exhibitorId = localStorage.getItem("userId");

  useEffect(() => {
    if (!exhibitorId) return;

    axios
      .get(`http://localhost:2000/api/exhibitors/myApplications/${exhibitorId}`)
      .then((res) => setApplications(res.data))
      .catch((err) => console.error("Error fetching applications:", err));
  }, [exhibitorId]);

  return (
    <div className="overflow-x-auto rounded-box p-4 mt-4 shadow shadow-amber-200">
      <h2 className="text-2xl font-bold mb-7 text-neutral">
        My Applications For Expo Registration
      </h2>

      {applications.length === 0 ? (
        <p className="text-red-700">You have not submitted any applications yet.</p>
      ) : (
        <>
          {/* Table view: show on medium screens and up */}
          <div className="hidden md:block">
            <table className="table w-full">
              <thead>
                <tr>
                  <th className="text-lg">Expo</th>
                  <th className="text-lg">Company</th>
                  <th className="text-lg">Products</th>
                  <th className="text-lg">Documents</th>
                  <th className="text-lg">Status</th>
                  <th className="text-lg">Submitted At</th>
                </tr>
              </thead>
              <tbody className="py-4">
                {applications.map((app) => (
                  <tr key={app._id} className="">
                    <td>{app.expo?.title || "-"}</td>
                    <td>{app.companyDetails}</td>
                    <td>{app.products}</td>
                    <td>{app.documents}</td>
                    <td
                      className={`text-lg font-bold ${
                        app.status === "approved"
                          ? "text-green-700"
                          : app.status === "rejected"
                          ? "text-red-500"
                          : "text-black"
                      }`}
                    >
                      {app.status}
                    </td>
                    <td className="font-bold">
                      {new Date(app.createdAt).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Card view: show on small / below medium screens */}
          <div className="md:hidden space-y-4">
            {applications.map((app) => (
              <div
                key={app._id}
                className="bg-white rounded-lg shadow p-4"
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-gray-800">
                    {app.expo?.title || "-"}
                  </span>
                
                </div>
                <div className="mb-1">
                  <span className="font-medium">Company: </span>
                  <span className="text-gray-800">{app.companyDetails}</span>
                </div>
                <div className="mb-1">
                  <span className="font-medium">Products: </span>
                  <span className="text-gray-800">{app.products}</span>
                </div>
                {app.documents && (
                  <div className="mb-1">
                    <span className="font-medium">Documents: </span>
                    <span className="text-gray-800">{app.documents}</span>
                  </div>
                )}
                <div className="mt-2">
                  <span className="font-medium">Submitted At: </span>
                  <span className="text-gray-600">
                    {new Date(app.createdAt).toLocaleString()}
                  </span>
                  <br />
                    <span
                    className={`px-3 py-1 rounded-full text-sm font-bold ${
                      app.status === "approved"
                        ? "bg-green-100 text-green-700"
                        : app.status === "rejected"
                        ? "bg-red-100 text-red-500"
                        : "bg-gray-200 text-gray-800"
                    }`}
                  >
                    {app.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default MyApplications;
