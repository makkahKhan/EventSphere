import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaTrash } from "react-icons/fa";
import Slider from "react-slick"; // react-slick slider
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import bgImg from "../../../assets/hero.png"
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Feedback = () => {
  const [feedback, setFeedback] = useState("");
  const [loading, setLoading] = useState(false);
  const [feedbacks, setFeedbacks] = useState([]);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const navigate = useNavigate();

  const currentUserId = localStorage.getItem("userId");
const role = localStorage.getItem("role"); // plain string
  useEffect(() => {
    const fetchFeedbacks = async () => {
      try {
        const res = await fetch("http://localhost:2000/api/feedback");
        const data = await res.json();
        if (res.ok) setFeedbacks(data);
      } catch (err) {
        console.error("Error fetching feedbacks:", err);
      }
    };
    fetchFeedbacks();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!currentUserId) {
      setShowLoginModal(true);
      return;
    }
    if (role !== "attendee") {
    toast.error("Feedback is only allowed for attendees");
    return;
  }

    if (!feedback.trim()) return toast.error("Feedback cannot be empty!");

    try {
      setLoading(true);
      const res = await fetch("http://localhost:2000/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ feedback, userId: currentUserId }),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success("Feedback submitted successfully!");
        setFeedback("");
        setFeedbacks((prev) => [...prev, data.data]);
      } else toast.error(data.message || "Error submitting feedback");
    } catch (err) {
      console.error("Error submitting feedback:", err);
      toast.error("Something went wrong. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  const confirmDelete = (id) => {
    setDeleteId(id);
    setShowDeleteModal(true);
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      const res = await fetch(`http://localhost:2000/api/feedback/${deleteId}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: currentUserId }),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success("Feedback deleted successfully!");
        setFeedbacks(feedbacks.filter((fb) => fb._id !== deleteId));
      } else toast.error(data.message || "Error deleting feedback");
    } catch (err) {
      console.error("Error deleting feedback:", err);
      toast.error("Something went wrong. Try again later.");
    } finally {
      setShowDeleteModal(false);
      setDeleteId(null);
    }
  };

  // Slider settings
  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    centerMode: true,
    centerPadding: "0px",
    adaptiveHeight: true,
    arrows: true,
   
  };

  return (
    <div className="bg-[#e5e5e6] min-h-screen flex flex-col">

      {/* Hero Section */}
   <section
  className="text-black min-h-[40vh] sm:min-h-[47vh] py-16 sm:py-20 px-4 sm:px-6 text-center flex flex-col items-center justify-center bg-cover bg-no-repeat"
  style={{
    backgroundImage: `url(${bgImg})`,
    backgroundPosition: "left",
  }}
>
  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">
    We Value Your Voice!
  </h2>
  <p className="max-w-2xl mx-auto text-base sm:text-lg mb-4 sm:mb-6 px-2">
    Share your feedback and help us make our events even better.
    Your thoughts are important and inspire us to improve!
  </p>
  <button
    className="bg-white text-yellow-600 font-semibold px-4 sm:px-6 py-2 sm:py-3 rounded-lg shadow hover:bg-neutral hover:text-white transition-all duration-300"
    onClick={() =>
      window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" })
    }
  >
    Give Your Feedback
  </button>
</section>


      {/* Testimonials Slider */}
      <section className="py-16 px-6 ">
         <ToastContainer position="top-right" autoClose={3000} />
        
        <div className="max-w-5xl mx-auto text-center">
          <h3 className="text-3xl font-bold text-gray-800 mb-6">What People Say's</h3>
          <p className="text-gray-600 max-w-2xl mx-auto mb-10 text-lg">
            Our events bring people together. Here’s what our attendees love about us!
          </p>

          {feedbacks.length > 0 ? (
            <Slider {...sliderSettings}>
              {feedbacks.map((fb) => (
                <div key={fb._id} className="flex justify-center px-4">
                  <div className="bg-white  py-10 rounded-xl shadow-md flex flex-col items-center relative max-w-md mx-auto">
                    {fb.user?._id === currentUserId && (
                      <FaTrash
                        className="absolute top-2 right-2 text-red-500 cursor-pointer hover:text-red-700"
                        onClick={() => confirmDelete(fb._id)}
                      />
                    )}
                    {fb.user?.logo && (
                      <img
                        src={`http://localhost:2000/uploads/${fb.user.logo}`}
                        alt="User Logo"
                        className="w-30 h-30 rounded-full mb-4 object-cover"
                      />
                    )}
                    <p className="text-gray-600 italic text-lg">"{fb.feedback}"</p>
                    <h4 className="mt-4 font-bold text-yellow-600">— {fb.user?.name}</h4>
                    <p className="text-lg text-gray-500">{fb.user?.email}</p>
                  </div>
                </div>
              ))}
            </Slider>
          ) : (
            <p className="text-gray-500">No feedback yet. Be the first to share!</p>
          )}
        </div>
      </section>

      {/* Feedback Form */}
      <section className="max-w-4xl mx-auto w-full px-6 py-12">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Share Your Experience</h2>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label className="block text-lg font-medium text-gray-700 mb-2">
                Your Feedback
              </label>
              <textarea
                rows="4"
                placeholder="Write your feedback here..."
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-[15px] focus:ring-2 focus:ring-amber-100 outline-none"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-yellow-500 text-white py-5 rounded-[30px]  font-semibold hover:bg-neutral transition disabled:opacity-50"
            >
              {loading ? "Submitting..." : "Submit Feedback"}
            </button>
          </form>
        </div>
      </section>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96 text-center">
            <h2 className="text-lg font-bold mb-4">Delete Feedback</h2>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete this feedback?
            </p>
            <button
              className="bg-red-500 text-white px-4 py-2 rounded-lg mr-2 hover:bg-red-600"
              onClick={handleDelete}
            >
              Delete
            </button>
            <button
              className="bg-gray-300 px-4 py-2 rounded-lg hover:bg-gray-400"
              onClick={() => setShowDeleteModal(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96 text-center">
            <h2 className="text-lg font-bold mb-4">Login Required</h2>
            <p className="text-gray-600 mb-6">You need to login to submit feedback.</p>
            <button
              className="bg-yellow-500 text-white px-4 py-2 rounded-lg mr-2 hover:bg-yellow-600"
              onClick={() => {
                setShowLoginModal(false);
                navigate("/login");
              }}
            >
              Login
            </button>
            <button
              className="bg-gray-300 px-4 py-2 rounded-lg hover:bg-gray-400"
              onClick={() => setShowLoginModal(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Feedback;
