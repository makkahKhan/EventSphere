import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  Calendar,
  MapPin,
  Clock,
  Mic,
  Palette,
  ArrowLeft,
  Building,
  Users,
  Briefcase,
  List,
} from "lucide-react";

export default function ExpoDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [expo, setExpo] = useState(null);
  const [schedules, setSchedules] = useState([]);
  const [attendees, setAttendees] = useState([]);
  const [exhibitors, setExhibitors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("details");

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const fetchExpoData = async () => {
      setLoading(true);
      try {
        // Expo
        const expoRes = await axios.get(`http://localhost:2000/api/expos/${id}`);
        setExpo(expoRes.data);

        // Schedules
        const scheduleRes = await axios.get(
          `http://localhost:2000/api/schedules/expo/${id}`
        );
        setSchedules(scheduleRes.data);

        // Attendees
        
       const attendeeRes = await axios.get(
  `http://localhost:2000/api/UserSchedules/attendees/expo/${id}`
);
setAttendees(attendeeRes.data);

        // Exhibitors
        const exhibitorRes = await axios.get(
          `http://localhost:2000/api/exhibitors/approved/${id}`
        );
        setExhibitors(exhibitorRes.data);
      } catch (err) {
        console.error("Error fetching data:", err);
        toast.error("Failed to fetch expo data.");
      } finally {
        setLoading(false);
      }
    };

    fetchExpoData();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  if (!expo) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center p-4">
        <h2 className="text-2xl font-bold text-gray-800">Expo not found</h2>
        <p className="text-gray-500 mt-2">
          The expo you are looking for does not exist or has been removed.
        </p>
        <button
          onClick={() => navigate("/")}
          className="mt-4 px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
        >
          Go to Home
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto mb-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-yellow-500 hover:text-black font-medium"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Expos
        </button>
      </div>

      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="relative">
          <img
             src={`http://localhost:2000/uploads/${expo.img}`}  // ✅ add /uploads/
   
            alt={expo.title}
            className="w-full h-64 md:h-80 object-cover"
          />
          <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-md">
  <h1 className="text-xl [@media(max-width:400px)]:text-base md:text-3xl font-bold text-gray-800">
    {expo.title}
  </h1>
</div>

        </div>

        <div className="border-b border-gray-200">
  <nav className="flex flex-wrap sm:flex-nowrap overflow-x-auto px-4 sm:px-6">
    {[
      { key: "details", label: "Details" },
      { key: "attendees", label: `Attendees (${attendees.length})` },
      { key: "exhibitors", label: `Exhibitors (${exhibitors.length})` },
    ].map((tab) => (
      <button
        key={tab.key}
        onClick={() => setActiveTab(tab.key)}
        className={`py-3 px-2 sm:px-4 text-sm sm:text-base font-medium capitalize border-b-2 transition-colors whitespace-nowrap ${
          activeTab === tab.key
            ? "border-yellow-500 text-yellow-600"
            : "border-transparent text-gray-500 hover:text-gray-700"
        }`}
      >
        {tab.label}
      </button>
    ))}
  </nav>
</div>

        <div className="p-6 md:p-8">
          {/* Details Tab */}
        {/* Details Tab */}
{activeTab === "details" && (
  <>
    {schedules.length > 0 ? (
      <div className="space-y-6">
        {/* Expo Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="flex items-center p-4 bg-purple-50 rounded-lg">
            <MapPin className="h-5 w-5 text-purple-600 mr-3" />
            <div>
              <p className="text-sm text-gray-600">Location</p>
              <p className="font-semibold">{expo.location}</p>
            </div>
          </div>
          <div className="flex items-center p-4 bg-blue-50 rounded-lg">
            <Calendar className="h-5 w-5 text-blue-600 mr-3" />
            <div>
              <p className="text-sm text-gray-600">End Date</p>
              <p className="font-semibold">
                {new Date(expo.endDate).toLocaleDateString()}
              </p>
            </div>
          </div>
          <div className="flex items-center p-4 bg-blue-50 rounded-lg">
            <Calendar className="h-5 w-5 text-blue-600 mr-3" />
            <div>
              <p className="text-sm text-gray-600">Start Date</p>
              <p className="font-semibold">
                {new Date(expo.startDate).toLocaleDateString()}
              </p>
            </div>
          </div>
         
    

        {/* Schedules Grid */}
          {schedules.map((s) => (
            <React.Fragment key={s._id}>
              {/* Title */}
              <div className="flex items-center p-4 bg-purple-50 rounded-lg">
                <List className="h-5 w-5 text-purple-600 mr-3" />
                <div>
                  <p className="text-sm text-gray-600">Schedule Title</p>
                  <p className="font-semibold">{s.title}</p>
                </div>
              </div>

              {/* Speaker */}
              <div className="flex items-center p-4 bg-green-50 rounded-lg">
                <Mic className="h-5 w-5 text-green-600 mr-3" />
                <div>
                  <p className="text-sm text-gray-600">Speaker</p>
                  <p className="font-semibold">
                    {expo.speaker || s.speaker || "TBA"}
                  </p>
                </div>
              </div>

              {/* Start Time */}
              <div className="flex items-center p-4 bg-blue-50 rounded-lg">
                <Clock className="h-5 w-5 text-blue-600 mr-3" />
                <div>
                  <p className="text-sm text-gray-600">Start Time</p>
                  <p className="font-semibold">{s.startTime}</p>
                </div>
              </div>

              {/* End Time */}
              <div className="flex items-center p-4 bg-orange-50 rounded-lg">
                <Clock className="h-5 w-5 text-orange-600 mr-3" />
                <div>
                  <p className="text-sm text-gray-600">End Time</p>
                  <p className="font-semibold">{s.endTime}</p>
                </div>
              </div>

              {/* Location */}
              {s.location && (
                <div className="flex items-center p-4 bg-pink-50 rounded-lg">
                  <MapPin className="h-5 w-5 text-pink-600 mr-3" />
                  <div>
                    <p className="text-sm text-gray-600">Location</p>
                    <p className="font-semibold">{s.location}</p>
                  </div>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    ) : (
      <p className="text-center text-gray-600 text-lg font-medium py-8">
        ⚠️ No schedules available for this expo.
      </p>
    )}
  </>
)}


          {/* Attendees Tab */}
          {activeTab === "attendees" && (
            <div>
              <h2 className="text-xl font-bold mb-4 flex items-center">
                <Users className="h-5 w-5 text-purple-600 mr-2" /> Registered Attendees
              </h2>
              {attendees.length > 0 ? (
                <ul className="space-y-2">
                  {attendees.map((a) => (
                    <li
                      key={a._id}
                      className="p-4 bg-gray-50 rounded-lg border border-gray-200"
                    >
                      <p className="font-semibold">{a.name}</p>
                      <p className="text-gray-600 text-sm">{a.email}</p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500">No attendees registered yet.</p>
              )}
            </div>
          )}

          {/* Exhibitors Tab */}
          {activeTab === "exhibitors" && (
            <div>
              <h2 className="text-xl font-bold mb-4 flex items-center">
                <Briefcase className="h-5 w-5 text-purple-600 mr-2" /> Approved Exhibitors
              </h2>
              {exhibitors.length > 0 ? (
                exhibitors.map((ex) => (
                  <div
                    key={ex._id}
                    className="p-4 bg-gray-50 rounded-lg border border-gray-200 mb-3"
                  >
                    <h3 className="font-semibold">{ex.name}</h3>
                    <p className="text-gray-600 text-sm">{ex.email}</p>
                    {ex.productsOrServices && (
                      <p className="mt-2">
                        <strong>Products/Services:</strong> {ex.productsOrServices}
                      </p>
                    )}
                    {ex.documents && (
                      <p className="mt-1">
                        <strong>Documents:</strong> {ex.documents}
                      </p>
                    )}
                  </div>
                ))
              ) : (
                <p className="text-gray-500">No approved exhibitors yet.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
