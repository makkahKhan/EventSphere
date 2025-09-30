import React, { useEffect, useState } from "react";
import axios from "axios";

const API_BASE = "http://localhost:2000";

const ExhibitorHome = () => {
  const [stats, setStats] = useState({
    expos: 0,
    schedules: 0,
    exhibitors: 0,
    booths: 0,
    attendees: 0,         // ✅ new
    registrations: 0,     // ✅ new
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [
          exposRes,
          exhibitorsRes,
          boothsRes,
          attendeesRes,
          registrationsRes,
        ] = await Promise.all([
          axios.get(`${API_BASE}/api/expos`),
          axios.get(`${API_BASE}/api/users?role=exhibitor`),
          axios.get(`${API_BASE}/api/booths/count`),
          axios.get(`${API_BASE}/api/users?role=attendee`),       // fetch total attendees
          axios.get(`${API_BASE}/api/UserSchedules`)               // fetch total registrations
        ]);

        setStats({
          expos: exposRes.data.length || 0,
          exhibitors: exhibitorsRes.data.users ? exhibitorsRes.data.users.length : 0,
          booths: boothsRes.data.count || 0,
          attendees: attendeesRes.data.users ? attendeesRes.data.users.length : 0, // total attendees
          registrations: registrationsRes.data.length || 0,                          // total registrations
        });
      } catch (err) {
        console.error("Error fetching stats", err);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="p-6 grid lg:grid-cols-3  md:grid-cols-2 gap-6">
      {/* Expo Card */}
      <div className="bg-red-500 shadow-lg rounded-2xl py-6 p-6 text-center">
        <h3 className="text-lg text-white font-semibold">Total Expos</h3>
        <p className="text-3xl font-bold text-white">{stats.expos}</p>
      </div>

      {/* Exhibitors Card */}
      <div className="bg-purple-400 shadow-lg rounded-2xl p-6 text-center">
        <h3 className="text-lg font-semibold text-white">Total Exhibitors</h3>
        <p className="text-3xl font-bold text-white">{stats.exhibitors}</p>
      </div>

      {/* Booths Card */}
      <div className="bg-blue-400 shadow-lg rounded-2xl p-6 text-center">
        <h3 className="text-lg font-semibold text-white">Total Booths</h3>
        <p className="text-3xl font-bold text-white">{stats.booths}</p>
      </div>

      {/* Attendees Card */}
      <div className="bg-orange-400 shadow-lg rounded-2xl p-6 text-center">
        <h3 className="text-lg font-semibold text-white">Total Attendees</h3>
        <p className="text-3xl font-bold text-white">{stats.attendees}</p>
      </div>

      {/* Registrations Card */}
      <div className="bg-teal-500 shadow-lg rounded-2xl p-6 text-center">
        <h3 className="text-lg font-semibold text-white">Total Registrations</h3>
        <p className="text-3xl font-bold text-white">{stats.registrations}</p>
      </div>
    </div>
  );
};

export default ExhibitorHome;
