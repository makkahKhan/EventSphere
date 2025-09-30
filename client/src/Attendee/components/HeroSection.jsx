
import React from "react";
import { Splide, SplideSlide, } from "@splidejs/react-splide";
import "@splidejs/splide/dist/css/splide.min.css";
import { Link } from "react-router-dom";
import bgImage2 from "../../assets/hero-4.jpg";
import bgImage3 from "../../assets/hero-5.jpg";
import bgImage1 from "../../assets/hero.jpg";


const HeroSection = () => {
  const slides = [
     { id: 2, image: bgImage3, title: "Revolutionize Your Event Management" },
    { id: 1, image: bgImage2, title: "Maximize Exhibitor Success" },
     {id: 3, image: bgImage1, title: "Streamline Event Operations" },
    
  ];

  return (
    <section className="relative w-full h-screen">
      <Splide
        options={{
          type: "loop",
          autoplay: true,
          interval: 5000,
          pauseOnHover: true,
          arrows: false,
          pagination: true,
        }}
        className="h-full"
      >
        {slides.map((slide) => (
          <SplideSlide key={slide.id}>
            <div
              className="w-full h-screen bg-cover bg-center flex flex-col items-center justify-center relative"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="absolute inset-0 bg-black/50"></div>

              <div className="relative z-10 text-center px-4">
                <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">
                  {slide.title}
                </h1>
                <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-3xl mx-auto">
                  EventSphere is the comprehensive platform for organizing large-scale expos and trade shows.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                 <Link to="/events">
                    <button
                  className="px-3 py-1 bg-amber-400 font-medium text-lg btn  btn-lg text-white rounded hover:bg-white hover:text-gray-800">
                     Explore Event's
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </SplideSlide>
        ))}
      </Splide>
    </section>
  );
};

export default HeroSection;


