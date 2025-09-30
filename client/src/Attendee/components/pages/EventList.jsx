
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Search, Calendar, MapPin, Star, ArrowRight , LayoutGrid } from "lucide-react";
import bgImg from "../../../assets/hero.png";

const EventList = () => {
    const [expos, setExpos] = useState([]);
  const [expoBoothCounts, setExpoBoothCounts] = useState([]);
   const [filteredExpos, setFilteredExpos] = useState([]);
   const [searchTerm, setSearchTerm] = useState("");
   const [loading, setLoading] = useState(true);
   const navigate = useNavigate();
  // Fetch expos
  useEffect(() => {
    axios
      .get("http://localhost:2000/api/expos")
      .then((res) => {
        setExpos(res.data);
        setFilteredExpos(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching expos:", err);
        setLoading(false);
      });
  }, []);

  // Fetch expo booth counts
  useEffect(() => {
    axios
      .get("http://localhost:2000/api/booths/expo-counts")
      .then((res) => setExpoBoothCounts(res.data))
      .catch((err) => console.error("Error fetching booth counts:", err));
  }, []);

  // Filter expos based on search
  useEffect(() => {
    const filtered = expos.filter(
      (expo) =>
        expo &&
        ((expo.title &&
          expo.title.toLowerCase().includes(searchTerm.toLowerCase())) ||
          (expo.location &&
            expo.location.toLowerCase().includes(searchTerm.toLowerCase())) ||
          (expo.theme &&
            expo.theme.toLowerCase().includes(searchTerm.toLowerCase())))
    );
    setFilteredExpos(filtered);
  }, [searchTerm, expos]);

  // Merge expo data with booth counts
  const exposWithBooths = filteredExpos.map((expo) => {
    const countObj = expoBoothCounts.find((b) => b.expoId === expo._id);
    return {
      ...expo,
      booths: countObj ? countObj.totalBooths : 0,
    };
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl font-semibold">Loading expos...</p>
      </div>
    );
  }

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 z-0 bg-cover bg-bottom"
          style={{
            backgroundImage: `url(${bgImg})`,
          }}
        ></div>

        <div className="px-4 mx-auto max-w-4xl text-center z-10 relative">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6">
            Discover Amazing <span className="text-yellow-400">Expos</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-200 max-w-2xl mx-auto mb-6 sm:mb-8">
            Explore the most exciting exhibitions and events happening around
            you. Book your tickets and booths with ease.
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search expos by title, location, or theme..."
              className="w-full pl-10 pr-4 py-3 sm:py-4 rounded-xl border border-gray-300 
                         focus:ring-2 focus:ring-yellow-500 focus:border-transparent 
                         shadow-lg text-base sm:text-lg bg-white/30 backdrop-blur-md"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-12 sm:h-16 bg-gradient-to-t from-gray-50 to-transparent"></div>
      </section>

      {/* Main Content */}
      <div className="min-h-screen bg-[#e5e5e6] py-8 sm:py-12 px-3 sm:px-6 lg:px-8 -mt-12 sm:-mt-16 relative z-10">
        {/* Results Count */}
        <div className="max-w-7xl mx-auto mb-6 sm:mb-8">
          <p className="text-gray-600 text-base sm:text-lg">
            {exposWithBooths.length}{" "}
            {exposWithBooths.length === 1 ? "expo" : "expos"} found
            {searchTerm && ` for "${searchTerm}"`}
          </p>
        </div>

        {/* Expos Grid */}
        <div className="max-w-7xl mx-auto">
          {exposWithBooths.length === 0 ? (
            <div className="text-center py-10 sm:py-16">
              <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg max-w-md mx-auto">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="h-8 w-8 sm:h-10 sm:w-10 text-gray-400" />
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-2 sm:mb-3">
                  No expos found
                </h3>
                <p className="text-gray-600 text-sm sm:text-base mb-4">
                  Try adjusting your search terms or check back later for new
                  events.
                </p>
                <button
                  onClick={() => setSearchTerm("")}
                  className="px-4 sm:px-6 py-2 bg-gradient-to-r from-[#625FFF] to-[#9813FA] text-white rounded-lg hover:from-[#4F4BFF] hover:to-[#7A0FDA] transition-colors text-sm sm:text-base"
                >
                  Clear Search
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {exposWithBooths.map((expo) => (
                <div
                  key={expo._id}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
                >
                  <div className="relative">
                    <img
                      src={`http://localhost:2000/uploads/${expo.img}`}
                      alt={expo.title}
                      className="w-full h-40 sm:h-48 object-cover"
                      onError={() => {
                        e.target.src =
                          "https://images.unsplash.com/photo-1551817958-d9d86fb29431?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
                      }}
                    />
                    <div className="absolute top-3 sm:top-4 right-3 sm:right-4">
                      <span className="inline-flex items-center px-2 sm:px-3 py-1 rounded-full text-xs font-semibold bg-white text-gray-800 shadow-md">
                        <Star className="h-3 w-3 sm:h-4 sm:w-4 fill-current mr-1" />
                        Featured
                      </span>
                    </div>
                  </div>

                  <div className="p-4 sm:p-6">
                    <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-2 sm:mb-3 line-clamp-1">
                      {expo.title}
                    </h2>

                    <div className="flex items-center text-gray-600 mb-2 sm:mb-3 text-sm sm:text-base">
                      <Calendar className="h-4 w-4 mr-2 flex-shrink-0" />
                      <span>{new Date(expo.startDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center text-gray-600 mb-2 sm:mb-3 text-sm sm:text-base">
                      <Calendar className="h-4 w-4 mr-2 flex-shrink-0" />
                      <span>{new Date(expo.endDate).toLocaleDateString()}</span>
                    </div>
                   <div className="flex items-center text-gray-600 mb-2 sm:mb-3 text-sm sm:text-base">
                    <LayoutGrid className="h-4 w-4 mr-2 flex-shrink-0 text-gray-500" />

                     <span className="text-xs sm:text-sm text-gray-600 font-medium">
                        {expo.booths} {expo.booths === 1 ? "Booth" : "Booths"}
                      </span>
</div>
                    <div className="flex items-center text-gray-600 mb-3 sm:mb-4 text-sm sm:text-base">
                      <MapPin className="h-4 w-4 mr-2 flex-shrink-0" />
                      <span>{expo.location}</span>
                    </div>

                    <p className="text-gray-700 mb-3 sm:mb-4 line-clamp-2 text-sm sm:text-base">
                      {expo.description}
                    </p>

                    
                    <div className="flex justify-between items-center mb-3 sm:mb-4">
                      <span className="inline-block bg-neutral text-white text-xs sm:text-sm px-2 sm:px-3 py-1 sm:py-2 rounded-full font-medium">
                        {expo.theme}
                      </span>
                      
                    </div>

                    <button
                      onClick={() => navigate(`/event/${expo._id}`)}
                      className="w-full sm:w-auto btn bg-amber-500 btn-lg sm:btn-md hover:bg-black text-white hover:border-0 transition-all duration-300 rounded-3xl flex items-center justify-center"
                    >
                      View Details
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        .line-clamp-1 {
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </>
  );
};

export default EventList;
