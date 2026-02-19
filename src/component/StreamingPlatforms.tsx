"use client";

import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

export default function StreamingPlatforms() {
  const platforms = [
    {
      id: "netflix",
      name: "Netflix",
      image: "/images/netflix.png",
    },
    {
      id: "prime",
      name: "Prime Video",
      image: "/images/primevideo.png",
    },
    {
      id: "disney",
      name: "Disney+",
      image: "/images/hotstar.png",
    },
    {
      id: "hbo",
      name: "HBO Max",
      image: "/images/hbo.png",
    },
    {
      id: "hulu",
      name: "Hulu",
      image: "/images/hul.png",
    },
    {
      id: "netflix",
      name: "Netflix",
      image: "/images/netflix.png",
    },
  ];

  return (
    <div className="mt-10 ps-4">
      <h2 className="text-xl md:text-2xl font-bold text-black mb-4">
        Streaming on Platforms
      </h2>

      <Swiper
        modules={[Navigation]}
        navigation={{
          prevEl: ".swiper-button-prev-platforms",
          nextEl: ".swiper-button-next-platforms",
        }}
        spaceBetween={24}
        slidesPerView={2}
        breakpoints={{
          640: {
            slidesPerView: 3,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 4,
            spaceBetween: 24,
          },
          1024: {
            slidesPerView: 5,
            spaceBetween: 24,
          },
          1280: {
            slidesPerView: 5.5,
            spaceBetween: 24,
          },
        }}
        className="relative group"
      >
        {platforms.map((platform) => (
          <SwiperSlide key={platform.id} style={{ width: "auto" }}>
            <div className="relative group">
              {/* Platform Logo Image */}
              <div className="w-40 h-24 flex items-center justify-center object-contain overflow-hidden transition-all duration-300 cursor-pointer">
                <Image
                  src={platform.image}
                  alt={platform.name}
                  width={100}
                  height={100}
                  className="w-full h-full object-contain hover:scale-110 transition-transform duration-300"
                />
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Navigation Buttons */}
      <div className="swiper-button-prev-platforms absolute left-0 top-1/2 transform -translate-y-1/2 z-20 bg-yellow-500/80 hover:bg-yellow-600 p-2 rounded-full transition-all cursor-pointer">
        <svg
          className="w-6 h-6 text-black"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </div>
      <div className="swiper-button-next-platforms absolute right-0 top-1/2 transform -translate-y-1/2 z-20 bg-yellow-500/80 hover:bg-yellow-600 p-2 rounded-full transition-all cursor-pointer">
        <svg
          className="w-6 h-6 text-black"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </div>
    </div>
  );
}
