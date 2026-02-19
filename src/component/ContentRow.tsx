'use client';

import React from 'react';
import { Star } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function ContentRow({ title, items, featured = false }) {
  return (
    <div className="ps-4 mt-10">
      <h2 className="text-xl md:text-2xl font-bold text-black mb-4">{title}</h2>

      <Swiper
        modules={[Navigation, Pagination]}
        navigation={{
          prevEl: '.swiper-button-prev-custom',
          nextEl: '.swiper-button-next-custom',
        }}
        pagination={{ clickable: true }}
        spaceBetween={16}
        slidesPerView={3.5}
        className="relative group"
      >
        {items.map((item, index) => {
          const isFeatured = featured && index === 0; 

          return (
            <SwiperSlide
              key={`${item.title}-${item.year}-${index}`}
             
            >
              <div className="group cursor-pointer relative overflow-hidden rounded-lg transition-transform duration-300 hover:scale-105">
                {/* Card Image */}
                <div className={`relative overflow-hidden bg-gray-800`}>
                  <div className='w-full '>
                    <img
                      src={item.image}
                      alt={item.title}
                      className="object-contain w-100 group-hover:brightness-125 transition-all duration-300"
                    />
                  </div>

                  {/* Featured Badge */}
                  {isFeatured && (
                    <div className="absolute top-4 left-4 px-3 py-1 bg-primary text-black text-sm font-bold rounded-full">
                      Featured
                    </div>
                  )}

                  {/* Bottom Gradient Overlay */}
                  <div className="absolute inset-0 card-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Card Info - Bottom Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="text-white font-semibold text-sm md:text-base truncate mb-2">
                    {item.title}
                  </h3>

                  <div className="flex items-center justify-between text-xs md:text-sm text-white/80">
                    <div className="flex items-center gap-1">
                      <Star size={14} fill="#eab308" stroke="#eab308" />
                      <span>{item.rating}</span>
                    </div>
                    <span>{item.year}</span>
                  </div>
                </div>

                {/* Border for Featured (yellow) */}
                {isFeatured && (
                  <div className="absolute inset-0 rounded-lg border-2 border-primary pointer-events-none" />
                )}
              </div>
            </SwiperSlide>
          );
        })}

        {/* Custom Navigation Buttons */}
        <div className="swiper-button-prev-custom absolute left-0 top-1/2 transform -translate-y-1/2 z-20 bg-black/50 hover:bg-primary p-2 rounded-full transition-all cursor-pointer">
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </div>
        <div className="swiper-button-next-custom absolute right-0 top-1/2 transform -translate-y-1/2 z-20 bg-black/50 hover:bg-primary p-2 rounded-full transition-all cursor-pointer">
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
        :global(.swiper-button-prev-custom::after),
        :global(.swiper-button-next-custom::after) {
          content: '';
        }
      `}</style>
    </div>
  );
}
