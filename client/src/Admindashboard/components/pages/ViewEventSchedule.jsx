import React, { useState, useEffect } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ViewEventSchedule = () => {
  const [scheduleDetails, setScheduleDetails] = useState([]);
  const [expoList, setExpoList] = useState([]);

  const [editScheduleId, setEditScheduleId] = useState(null);
  const [editExpoId, setEditExpoId] = useState("");
  const [editTitle, setEditTitle] = useState("");
  const [editSpeaker, setEditSpeaker] = useState("");
  const [editLocation, setEditLocation] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editStartTime, setEditStartTime] = useState("");
  const [editEndTime, setEditEndTime] = useState("");

  const [deleteId, setDeleteId] = useState(null);
  const [showModal, setShowModal] = useState(false);

  //  Fetch schedule details
  const fetchScheduleDetails = async () => {
    try {
      const response = await axios.get("http://localhost:2000/api/schedules");
      setScheduleDetails(response.data);
    } catch (error) {
      console.error("Error fetching schedule details:", error);
    }
  };

  //  Fetch expos for dropdown
  const fetchExpos = async () => {
    try {
      const res = await axios.get("http://localhost:2000/api/expos");
      setExpoList(res.data);
    } catch (err) {
      console.error("Error fetching expos:", err);
    }
  };

  useEffect(() => {
    fetchScheduleDetails();
    fetchExpos();
  }, []);

  //  Edit Handlers
  const handleEdit = (schedule) => {
    setEditScheduleId(schedule._id);
    setEditExpoId(schedule.expo?._id || "");
    setEditTitle(schedule.title);
    setEditSpeaker(schedule.speaker);
    setEditLocation(schedule.location);
    setEditDescription(schedule.description);
    setEditStartTime(schedule.startTime || ""); // HH:mm
    setEditEndTime(schedule.endTime || "");
  };

  const handleEditSubmission = async (e) => {
    e.preventDefault();
    const updatedSchedule = {
      expo: editExpoId,
      title: editTitle,
      speaker: editSpeaker,
      location: editLocation,
      description: editDescription,
      startTime: editStartTime,
      endTime: editEndTime,
    };
    try {
      await axios.put(
        `http://localhost:2000/api/schedules/${editScheduleId}`,
        updatedSchedule
      );
      setEditScheduleId(null);
      toast.success("Schedule updated successfully!");
      fetchScheduleDetails();
    } catch (error) {
      console.error("Error updating schedule details:", error);
      toast.error("Failed to update schedule");
    }
  };

  const handleCancel = () => {
    setEditScheduleId(null);
  };

  // ✅ Delete Schedule
  const confirmDelete = (id) => {
    setDeleteId(id);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:2000/api/schedules/${id}`);
      setShowModal(false);
      setDeleteId(null);
      toast.success("Event Schedule deleted successfully!");
      fetchScheduleDetails();
    } catch (error) {
      console.error("Error deleting schedule:", error);
      toast.error("Failed to delete schedule");
    }
  };

  // ✅ Format time HH:mm → 12-hour
  const formatTime = (time) => {
    if (!time) return "—";
    const [hour, minute] = time.split(":");
    let h = parseInt(hour, 10);
    const ampm = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return `${h}:${minute} ${ampm}`;
  };

  return (
<div className="grid lg:grid-cols-2 md:grid-cols-1  sm:grid-cols-1  gap-6 p-4">
      {scheduleDetails.map((schedule) => (
        <div
          key={schedule._id}
          className="bg-white shadow-md rounded-2xl p-6 flex flex-col gap-4 hover:shadow-lg transition"
        >
          {/* Expo Info */}
          <div>
            <h2 className="text-xl font-bold text-gray-800">
              {schedule.expo ? (
                <>
                  {schedule.expo.title}{" "}
                  <span className="text-md text-gray-500">
                    ({schedule.expo.location})
                  </span>
                </>
              ) : (
                "—"
              )}
            </h2>
            {schedule.expo && (
              <p className="text-lg text-red-600 mt-1">
                📅{" "}
                {new Date(schedule.expo.startDate).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}{" "}
                –{" "}
                {new Date(schedule.expo.endDate).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
            )}
          </div>

          {/* Schedule Info */}
          <div className="space-y-2">
            <p>
              <span className="font-medium text-lg">Expo:</span>{" "}
              {editScheduleId === schedule._id ? (
                <select
                  className="select select-bordered w-full"
                  value={editExpoId}
                  onChange={(e) => setEditExpoId(e.target.value)}
                >
                  <option value="">-- Choose Expo --</option>
                  {expoList.map((expo) => (
                    <option key={expo._id} value={expo._id}>
                      {expo.title}
                    </option>
                  ))}
                </select>
              ) : (
                schedule.expo?.title || "—"
              )}
            </p>

            <p>
              <span className="font-medium text-lg">Title:</span>{" "}
              {editScheduleId === schedule._id ? (
                <input
                  type="text"
                  className="input input-bordered w-full text-lg"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                />
              ) : (
                schedule.title
              )}
            </p>

            <p>
              <span className="font-medium text-lg">Speaker:</span>{" "}
              {editScheduleId === schedule._id ? (
                <input
                  type="text"
                  className="input input-bordered w-full"
                  value={editSpeaker}
                  onChange={(e) => setEditSpeaker(e.target.value)}
                />
              ) : (
                schedule.speaker || "—"
              )}
            </p>

            <p>
              <span className="font-medium text-lg">Location:</span>{" "}
              {editScheduleId === schedule._id ? (
                <input
                  type="text"
                  className="input input-bordered w-full"
                  value={editLocation}
                  onChange={(e) => setEditLocation(e.target.value)}
                />
              ) : (
                schedule.location
              )}
            </p>

            <p>
              <span className="font-medium text-lg">Description:</span>{" "}
              {editScheduleId === schedule._id ? (
                <input
                  type="text"
                  className="input input-bordered w-full"
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                />
              ) : (
                schedule.description
              )}
            </p>

            <p>
              <span className="font-medium text-lg">Start Time:</span>{" "}
              {editScheduleId === schedule._id ? (
                <input
                  type="time"
                  className="input input-bordered w-full"
                  value={editStartTime}
                  onChange={(e) => setEditStartTime(e.target.value)}
                />
              ) : (
                formatTime(schedule.startTime)
              )}
            </p>

            <p>
              <span className="font-medium text-lg">End Time:</span>{" "}
              {editScheduleId === schedule._id ? (
                <input
                  type="time"
                  className="input input-bordered w-full"
                  value={editEndTime}
                  onChange={(e) => setEditEndTime(e.target.value)}
                />
              ) : (
                formatTime(schedule.endTime)
              )}
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-2 pt-2">
            {editScheduleId === schedule._id ? (
              <>
                <button
                  className="btn btn-neutral flex-1 btn-lg hover:bg-amber-500 hover:border-0 transition-all duration-200 hover:text-black"
                  onClick={handleCancel}
                >
                  Cancel
                </button>
                <button
                  className="btn btn-lg bg-amber-500 flex-1 hover:bg-black hover:text-white hover:border-0 transition-all duration-300"
                  onClick={handleEditSubmission}
                >
                  Save
                </button>
              </>
            ) : (
              <>
                <button
                  className="btn btn-lg bg-amber-500 flex-1 hover:bg-black hover:text-white hover:border-0 transition-all duration-300"
                  onClick={() => handleEdit(schedule)}
                >
                   Update
                </button>
                <button
                  className="btn btn-neutral flex-1 btn-lg hover:bg-amber-500 hover:border-0 transition-all duration-200 hover:text-black"
                  onClick={() => confirmDelete(schedule._id)}
                >
                  Delete
                </button>
              </>
            )}
          </div>
        </div>
      ))}

      {/* Delete Confirmation Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96">
            <h3 className="text-lg font-semibold mb-4">Confirm Delete</h3>
            <p className="mb-4">Are you sure you want to delete this schedule?</p>
            <div className="flex justify-end gap-3">
              <button
                className="btn btn-sm bg-gray-300"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>
              <button
                className="btn btn-sm bg-red-500 text-white"
                onClick={() => handleDelete(deleteId)}
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}

      <ToastContainer />
    </div>
  );
};

export default ViewEventSchedule;
