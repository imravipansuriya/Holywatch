'use client';

import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

export default function CreatorSection() {
  const [hoveredCreator, setHoveredCreator] = useState(null);

  const creators = [
    {
      id: 1,
      name: 'Winona Ryder',
      role: 'Actress',
      image: '/images/user-1.png',
      bio: 'Renowned for her iconic roles in indie and mainstream films.',
    },
    {
      id: 2,
      name: 'David Harbour',
      role: 'Actor',
      image: '/images/user-2.png',
      bio: 'Award-winning actor known for powerful performances.',
    },
    {
      id: 3,
      name: 'Millie Bobby Brown',
      role: 'Actress',
      image: '/images/user-3.png',
      bio: 'Emmy-nominated actress with a global fanbase.',
    },
    {
      id: 4,
      name: 'Finn Wolfhard',
      role: 'Actor',
      image: '/images/user-4.png',
      bio: 'Rising star with breakthrough performances.',
    },
    {
      id: 5,
      name: 'Shawn Levy',
      role: 'Director & Producer',
      image: '/images/user-5.png',
      bio: 'Visionary director behind acclaimed series.',
    },
    {
      id: 6,
      name: 'Gaten Matarazzo',
      role: 'Actor',
      image: '/images/user-1.png',
      bio: 'Talented young actor breaking barriers.',
    },
  ];

  return (
    <div className="px-6 md:px-12 py-8">
      <h2 className="text-xl md:text-2xl font-bold text-white mb-6">Popular Creators & Actors</h2>

      <Swiper
        modules={[Navigation]}
        navigation={{
          prevEl: '.swiper-button-prev-creators',
          nextEl: '.swiper-button-next-creators',
        }}
        spaceBetween={32}
        slidesPerView="auto"
        className="relative group"
      >
        {creators.map((creator) => (
          <SwiperSlide
            key={creator.id}
            style={{
              width: 'auto',
            }}
          >
            <div
              className="flex flex-col items-center"
              onMouseEnter={() => setHoveredCreator(creator.id)}
              onMouseLeave={() => setHoveredCreator(null)}
            >
              {/* Circular Image */}
              <div className="relative">
                <img
                  src={creator.image}
                  alt={creator.name}
                  className="w-20 h-20 md:w-24 md:h-24 rounded-full object-cover border-3 border-primary/30 transition-all duration-300 hover:border-primary hover:shadow-lg hover:shadow-primary/50 hover:scale-110"
                />

                {/* Online Indicator */}
                <div className="absolute bottom-0 right-0 w-5 h-5 bg-green-500 rounded-full border-2 border-background" />
              </div>

              {/* Name and Role */}
              <p className="text-white font-semibold text-center mt-3 text-sm md:text-base">
                {creator.name}
              </p>
              <p className="text-primary text-xs md:text-sm font-medium">{creator.role}</p>

              {/* Hover Card - Bio */}
              {hoveredCreator === creator.id && (
                <div className="absolute -top-32 left-1/2 transform -translate-x-1/2 w-48 p-4 bg-gray-900 border border-primary/50 rounded-lg shadow-2xl shadow-primary/30 z-20 animation-in fade-in duration-200">
                  <p className="text-white text-sm text-center mb-3">{creator.bio}</p>

                  <div className="flex gap-2 justify-center">
                    <button className="px-3 py-1 bg-primary/20 text-primary border border-primary rounded text-xs hover:bg-primary hover:text-black transition font-semibold">
                      Follow
                    </button>
                    <button className="px-3 py-1 bg-white/10 text-white border border-white/30 rounded text-xs hover:border-primary hover:text-primary transition">
                      More
                    </button>
                  </div>

                  {/* Arrow */}
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 w-3 h-3 bg-gray-900 border-t border-r border-primary/50 -translate-y-1 rotate-45" />
                </div>
              )}
            </div>
          </SwiperSlide>
        ))}

        {/* Custom Navigation Buttons */}
        <div className="swiper-button-prev-creators absolute left-0 top-1/2 transform -translate-y-1/2 z-20 bg-black/50 hover:bg-primary p-2 rounded-full transition-all cursor-pointer">
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </div>
        <div className="swiper-button-next-creators absolute right-0 top-1/2 transform -translate-y-1/2 z-20 bg-black/50 hover:bg-primary p-2 rounded-full transition-all cursor-pointer">
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </Swiper>

      <style jsx>{`
        :global(.swiper-button-prev-creators::after),
        :global(.swiper-button-next-creators::after) {
          content: '';
        }
      `}</style>
    </div>
  );
}
