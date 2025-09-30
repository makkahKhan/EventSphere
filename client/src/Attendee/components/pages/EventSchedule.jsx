

import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import bgImg from "../../../assets/hero.png";

export default function EventSchedulesAttendee() {
  const [schedules, setSchedules] = useState([]);
  const [expos, setExpos] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));
const role = localStorage.getItem("role"); // plain string

  const isLoggedIn = !!user;

  // Fetch schedules
  useEffect(() => {
    axios
      .get("http://localhost:2000/api/UserSchedules")
      .then((res) => setSchedules(res.data))
      .catch((err) => console.error(err));
  }, []);

  // Fetch expos
  useEffect(() => {
    axios
      .get("http://localhost:2000/api/expos")
      .then((res) => setExpos(res.data))
      .catch((err) => console.error(err));
  }, []);

  // Fetch bookmarks
  useEffect(() => {
    if (isLoggedIn) {
      axios
        .get(`http://localhost:2000/api/UserSchedules/bookmarks/${user._id}`)
        .then((res) => setBookmarks(res.data.map((b) => b.schedule._id)))
        .catch((err) => console.error(err));
    }
  }, [isLoggedIn]);

  const isBookmarked = (scheduleId) => bookmarks.includes(scheduleId);

  // ✅ Handle Register
  const handleRegister = async (schedule) => {
    if (!isLoggedIn) {
      toast.error("Please login first to register!");
      return;
    }
    if (role !== "attendee") {
      toast.error("Only attendees can register for an event");
      return;
    }
    try {
      const res = await axios.post(
        "http://localhost:2000/api/UserSchedules/register",
        { userId: user._id, scheduleId: schedule._id }
      );
      toast.success(res.data.message);
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    }
  };

  // ✅ Handle Bookmark
  const handleBookmark = async (schedule) => {
    if (!isLoggedIn) {
      toast.error(" Please login first to bookmark!");
      return;
    }
    if (role !== "attendee") {
      toast.error("Only attendees can bookmark for an event");
      return;
    }
    try {
      const res = await axios.post(
        "http://localhost:2000/api/UserSchedules/bookmark",
        { userId: user._id, scheduleId: schedule._id }
      );
      toast.success(res.data.message);
      setBookmarks((prev) =>
        prev.includes(schedule._id)
          ? prev.filter((id) => id !== schedule._id)
          : [...prev, schedule._id]
      );
    } catch (err) {
      toast.error(err.response?.data?.message || "Bookmark failed");
    }
  };

  // Format time
  const formatTime = (time) => {
    if (!time) return "—";
    const [hour, minute] = time.split(":");
    let h = parseInt(hour, 10);
    const ampm = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return `${h}:${minute} ${ampm}`;
  };

  const filteredSchedules = schedules.filter((s) =>
    s.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      {/* Hero Banner */}
      <div
        className="relative bg-gray-200 h-[300px] md:h-[360px] flex items-center justify-center text-center"
        style={{
          backgroundImage: `url(${bgImg})`,
          backgroundSize: "cover",
          backgroundPosition: "top",
        }}
      >
        <ToastContainer position="top-right" autoClose={3000} />

        <div className="relative z-10 max-w-2xl mx-auto px-4">
          <h1 className="text-xl md:text-4xl font-bold text-white mb-4">
            Explore Upcoming Expo Schedules
          </h1>
          <p className="text-sm md:text-lg text-gray-200 mb-6">
            Find sessions, speakers, and events that match your interest
          </p>

          {/* 🔍 Search */}
          <div className="flex justify-center">
            <input
              type="text"
              placeholder="Search by title, speaker, theme, location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full md:w-[500px] p-3 md:p-4 rounded-xl shadow-lg 
                         bg-white/90 backdrop-blur-md border border-gray-200 
                         focus:outline-none focus:ring-2 focus:ring-yellow-500 text-sm md:text-base"
            />
          </div>
        </div>
      </div>

      {/* 📅 Event Schedules */}
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-12 mt-3">
        <h2 className="text-xl md:text-2xl sm:text-2xl font-semibold mb-6 text-gray-800">
          Event Schedules
        </h2>

        {filteredSchedules.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
            {filteredSchedules.map((event) => {
              const expo = expos.find((ex) => ex._id === event.expo?._id);
              return (
                <div
                  key={event._id}
                  className="bg-white p-4 md:p-6 rounded-xl shadow-lg transition border border-yellow-100 hover:translate-y-2"
                >
                  {event.imageUrl && (
                    <img
                      src={event.imageUrl}
                      alt={event.title}
                      className="w-full h-40 md:h-48 object-cover rounded-lg mb-4"
                    />
                  )}

                  <h3 className="text-lg md:text-xl font-semibold text-gray-800">
                    {event.title}
                  </h3>

                  {expo && (
                    <>
                      <p className="text-gray-600 text-sm md:text-base">
                        🗓 {new Date(expo.startDate).toLocaleDateString()} -{" "}
                        {new Date(expo.endDate).toLocaleDateString()}
                      </p>
                      <p className="text-gray-600 text-sm md:text-base mt-1">
                        🎨 Theme: {expo.theme}
                      </p>
                      <p className="text-gray-600 text-sm md:text-base">
                        📍 {expo.location}
                      </p>
                    </>
                  )}

                  <p className="text-gray-600 text-sm md:text-base">
                    📍 {event.location}
                  </p>
                  <p className="text-gray-600 text-sm md:text-base">
                    ⏰ {formatTime(event.startTime)} - {formatTime(event.endTime)}
                  </p>
                  <p className="text-gray-700 text-sm md:text-base mt-2">
                    {event.description}
                  </p>
                  <p className="text-gray-600 text-sm md:text-base mt-1">
                    🎤 {event.speaker}
                  </p>

                  {/* Buttons responsive */}
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-3 mt-4">
                    <button
                      onClick={() => handleBookmark(event)}
                      className={`px-4 py-2 rounded-lg font-medium shadow transition text-sm md:text-base ${
                        isBookmarked(event._id)
                          ? "bg-gray-200 text-gray-700 hover:bg-gray-300"
                          : "bg-yellow-400 text-white hover:bg-yellow-500"
                      }`}
                    >
                      {isBookmarked(event._id)
                        ? "★ Bookmarked"
                        : "☆ Bookmark"}
                    </button>

                    <button
                      onClick={() => handleRegister(event)}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 shadow text-sm md:text-base"
                    >
                      Register
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-gray-500 text-center text-sm md:text-base">
            {searchQuery
              ? "No events match your search."
              : "No schedules found."}
          </p>
        )}

        {/* ⭐ Bookmarks */}
        <div className="mt-12">
          <h2 className="text-xl md:text-2xl font-semibold mb-4">
            ⭐ My Bookmarked Sessions
          </h2>
          {bookmarks.length > 0 ? (
            <ul className="list-disc list-inside text-gray-700 space-y-2 text-sm md:text-base">
              {schedules
                .filter((ev) => bookmarks.includes(ev._id))
                .map((ev) => (
                  <li key={ev._id}>
                    {ev.title} — {new Date(ev.startTime).toLocaleDateString()} at{" "}
                    {ev.startTime} - {ev.endTime}
                  </li>
                ))}
            </ul>
          ) : (
            <p className="text-gray-500 text-sm md:text-base">
              You haven't bookmarked any sessions yet.
            </p>
          )}
        </div>
      </div>
    </>
  );
}
