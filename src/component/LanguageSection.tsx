'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

export default function LanguageSection() {
  const [hoveredLang, setHoveredLang] = useState(null);

  const languages = [
    { id: 'en', name: 'English', flag: '/images/United Kingdom.png', code: 'EN' },
    { id: 'es', name: 'Spanish', flag: '/images/Spain.png', code: 'ES' },
    { id: 'fr', name: 'French', flag: '/images/France.png', code: 'FR' },
    { id: 'de', name: 'German', flag: '/images/Germany.png', code: 'DE' },
    { id: 'it', name: 'Italian', flag: '/images/Saudi Arabia.png', code: 'IT' },
    { id: 'pt', name: 'Portuguese', flag: '/images/Pakistan.png', code: 'PT' },
    { id: 'ja', name: 'Japanese', flag: '/images/China.png', code: 'JA' },
    { id: 'ko', name: 'Korean', flag: '/images/India.png', code: 'KO' },
    { id: 'tr', name: 'Turkish', flag: '/images/Turkey.png', code: 'TR' },
    { id: 'tr', name: 'Turkish', flag: '/images/Turkey.png', code: 'TR' },
    { id: 'tr', name: 'Turkish', flag: '/images/Turkey.png', code: 'TR' },
  ];

  return (
    <div className="ps-4 mt-10">
      <h2 className="text-xl md:text-2xl font-bold text-black mb-4">Languages</h2>

      <Swiper
        modules={[Navigation]}
        navigation={{
          prevEl: '.swiper-button-prev-languages',
          nextEl: '.swiper-button-next-languages',
        }}
        spaceBetween={24}
        slidesPerView={3}
        breakpoints={{
          640: {
            slidesPerView: 4,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 6,
            spaceBetween: 24,
          },
          1024: {
            slidesPerView: 8,
            spaceBetween: 24,
          },
          1280: {
            slidesPerView: 8.5,
            spaceBetween: 24,
          },
        }}
        className="relative group"
      >
        {languages.map((language) => (
          <SwiperSlide key={language.id} style={{ width: 'auto' }}>
            <div
              className="relative group flex flex-col items-center"
              onMouseEnter={() => setHoveredLang(language.id)}
              onMouseLeave={() => setHoveredLang(null)}
            >
              {/* Circular Flag Button */}
              <button
                className="w-20 h-20 rounded-full bg-gray-800/60 border-2 border-yellow-500/50 flex items-center justify-center overflow-hidden hover:border-yellow-500 hover:shadow-lg hover:shadow-yellow-500/50 transition-all duration-300 hover:scale-110"
              >
                <Image
                  src={language.flag}
                  alt={language.name}
                  width={80}
                  height={80}
                  className="w-full h-full object-cover"
                />
              </button>

              {/* Tooltip */}
              {hoveredLang === language.id && (
                <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 px-3 py-2 bg-yellow-500 text-black text-sm font-semibold rounded-lg whitespace-nowrap shadow-lg animation-in fade-in duration-200">
                  {language.name}
                  {/* Arrow */}
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-2 h-2 bg-yellow-500 -translate-y-1" />
                </div>
              )}

              {/* Language Code Below */}
              <p className="text-center text-white/60 text-xs mt-2 font-semibold">{language.code}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Navigation Buttons */}
      <div className="swiper-button-prev-languages absolute left-0 top-1/2 transform -translate-y-1/2 z-20 bg-yellow-500/80 hover:bg-yellow-600 p-2 rounded-full transition-all cursor-pointer">
        <svg
          className="w-6 h-6 text-black"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </div>
      <div className="swiper-button-next-languages absolute right-0 top-1/2 transform -translate-y-1/2 z-20 bg-yellow-500/80 hover:bg-yellow-600 p-2 rounded-full transition-all cursor-pointer">
        <svg
          className="w-6 h-6 text-black"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>

      

      <style jsx>{`
        :global(.swiper-button-prev-languages::after),
        :global(.swiper-button-next-languages::after) {
          content: '';
        }
        :global(.swiper-pagination) {
          display: none !important;
        }
      `}</style>
    </div>
  );
}
