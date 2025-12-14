import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const HeroSection = () => {
  return (
    <section className="pt-28 pb-16 bg-gradient-to-r from-purple-700 via-purple-600 to-blue-700 dark:from-gray-900 dark:via-gray-800 dark:to-black transition-all duration-500">
      <div className="max-w-7xl mx-auto px-4 text-center">

        {/* Animated Heading */}
        <h1 className="text-5xl md:text-7xl font-extrabold text-white drop-shadow-xl animate-[fadeInDown_1s_ease-in-out]">
          <span className="text-yellow-300">Discover</span> Your Next Book
        </h1>

        {/* Subtitle */}
        <p className="text-white/90 mt-4 text-lg md:text-2xl animate-[fadeIn_2s_ease-in-out]">
          Read • Learn • Grow • Explore 📚✨
        </p>

        {/* Explore Button */}
        <div className="mt-8 animate-[fadeInUp_1.2s_ease-in-out]">
          <a
            href="https://www.google.com/search?q=books"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 bg-gradient-to-r from-yellow-300 to-yellow-500 text-black font-bold text-lg rounded-full shadow-xl transform hover:scale-110 transition duration-300"
          >
            Explore Books
          </a>
        </div>

        {/* Glassmorphism Box */}
        <div className="mt-10 backdrop-blur-lg bg-white/10 dark:bg-white/5 border border-white/20 p-3 rounded-2xl shadow-2xl">

          {/* Slider */}
          <Swiper
            slidesPerView={1}
            spaceBetween={20}
            loop={true}
            pagination={{ clickable: true }}
            navigation={true}
            autoplay={{ delay: 2000 }}
            modules={[Pagination, Navigation, Autoplay]}
            className="rounded-xl overflow-hidden"
          >
            <SwiperSlide>
              <img
                src="https://images.unsplash.com/photo-1519681393784-d120267933ba"
                alt="Library Image 1"
                className="w-full h-72 md:h-96 object-cover"
              />
            </SwiperSlide>

            <SwiperSlide>
              <img
                src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac"
                alt="Library Image 2"
                className="w-full h-72 md:h-96 object-cover"
              />
            </SwiperSlide>

            <SwiperSlide>
              <img
                src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f"
                alt="Library Image 3"
                className="w-full h-72 md:h-96 object-cover"
              />
            </SwiperSlide>

            <SwiperSlide>
              <img
                src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570"
                alt="Library Image 4"
                className="w-full h-72 md:h-96 object-cover"
              />
            </SwiperSlide>
          </Swiper>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;
