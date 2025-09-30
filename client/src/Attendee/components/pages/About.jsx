import React from "react";
import bgImg from "../../../assets/about.jpeg";
import bgImg2 from "../../../assets/about-1.jpeg";
import bgImg3 from "../../../assets/hero.png"
import {Link} from 'react-router-dom'

const About = () => {
  return (


    <section className=" bg-gray-200 pb-20">
             {/* Hero Section */}
<section
  className="text-black py-20 px-6 text-center bg-cover bg-no-repeat bg-left flex flex-col justify-center items-center"
  style={{
    backgroundImage: `url(${bgImg3})`,
  }}
>
  <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 leading-snug">
    Creating Moments That Matter
  </h2>
  <p className="max-w-2xl mx-auto text-base sm:text-lg md:text-xl mb-6">
    At the heart of every event we organize is a desire to inspire, engage, and
    make every moment meaningful!
  </p>

   <Link to="/schedule">
  <button
    className="bg-white text-yellow-600 font-semibold px-6 py-3 rounded-lg shadow hover:bg-neutral hover:text-white transition-all duration-300"
    onClick={() =>
      window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" })
    }
  >
    Explore
  </button>
  </Link>
</section>

         
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
         

        
        {/* Heading */}
        <div className="max-w-3xl mb-10 text-center lg:text-left">
          <h3 className="text-lg md:text-[30px] font-semibold text-yellow-500 uppercase tracking-wide">
            About Us
          </h3>
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-gray-800 mt-2 leading-snug">
            Creating unforgettable event experiences that inspire, connect, and celebrate.
          </h2>
          <button
            type="button"
            className="mt-6 px-6 py-3 bg-yellow-500 text-white font-medium rounded-lg shadow-md hover:bg-yellow-600 transition"
          >
            Discover More
          </button>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Vision */}
          <article className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200">
            <img
              className="w-full h-64 md:h-130 sm:h-110 object-cover  transform transition-transform duration-500 hover:scale-110"
              src={bgImg2}
              alt="Our Vision"
              loading="lazy"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                <a href="#!" className="hover:text-yellow-600 transition">
                  Our Vision
                </a>
              </h3>
              <p className="text-gray-600 leading-relaxed">
                We believe every event has the power to create lasting memories.
                Our vision is to redefine event management by blending creativity,
                technology, and flawless execution to deliver world-class experiences.
              </p>
            </div>
          </article>

          {/* Approach */}
          <article className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200">
            <img

              className="w-full h-64  md:h-130 sm:h-110 object-cover transform transition-transform duration-500 hover:scale-110"
              src={bgImg}
              alt="Our Approach"
              loading="lazy"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                <a href="#!" className="hover:text-yellow-600 transition">
                  Our Approach
                </a>
              </h3>
              <p className="text-gray-600 leading-relaxed">
                From corporate conferences to cultural festivals, we focus on
                personalized planning, seamless coordination, and innovative
                solutions. Our approach ensures that every event we manage is
                impactful, engaging, and memorable for all participants.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default About;
