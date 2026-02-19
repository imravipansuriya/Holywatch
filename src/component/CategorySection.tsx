import React, { useState } from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function CategorySection() {
  const [activeCategory, setActiveCategory] = useState('movies');

  const categories = [
    {
      id: 'movies',
      name: 'Movies',
      image: '/images/movies.png'
    },
    {
      id: 'series',
      name: 'Series',
      image: '/images/movies.png'
    },
    {
      id: 'tv-channels',
      name: 'TV Channels',
      image: '/images/TVshows.png'
    },
    {
      id: 'radio',
      name: 'Radio',
      image: '/images/radio.png'
    },
    {
      id: 'tv-shows',
      name: 'TV Shows',
      image: '/images/tv.png'
    },
    {
      id: 'animations',
      name: 'Animations',
      image: '/images/animations.png'
    },
    {
      id: 'podcast',
      name: 'Podcast',
      image: '/images/podcast.png'
    },
  ];

  return (
    <div className="w-full ps-4 mt-10 ">
      <h2 className="text-xl md:text-2xl font-bold text-black mb-4">Browse By Category</h2>
      <div className="relative">
        <Swiper
          modules={[Navigation, Pagination]}
          navigation={{
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
          }}
          pagination={{ clickable: true }}
        
          spaceBetween={16}
          slidesPerView={1}
          breakpoints={{
            640: {
              slidesPerView: 3,
              spaceBetween: 16,
            },
            768: {
              slidesPerView: 4,
              spaceBetween: 16,
            },
            1024: {
              slidesPerView: 5,
              spaceBetween: 16,
            },
            1280: {
              slidesPerView: 6.5,
              spaceBetween: 16,
            },
          }}
          className="category-swiper"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category.id;

            return (
              <SwiperSlide key={category.id} className="w-full px-2">
                <button
                  onClick={() => setActiveCategory(category.id)}
                  className={`w-full flex flex-col items-center justify-center gap-3 p-6 rounded-xl transition-all duration-300 transform ${isActive
                      ? 'bg-gray-500/20 border-2 border-yellow-500 scale-105 shadow-lg shadow-yellow-500/50'
                      : 'bg-gray-400/30 border border-gray-700 hover:border-yellow-500/50 hover:bg-gray-800/40 hover:scale-105'
                    }`}
                >
                  <div
                    className={`w-16 h-16 rounded-lg overflow-hidden transition-transform ${isActive ? 'scale-125' : 'scale-100 group-hover:scale-110'
                      }`}
                  >
                    <Image
                      src={category.image}
                      alt={category.name}
                      width={64}
                      height={64}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span
                    className={`text-xs md:text-sm font-semibold text-center leading-tight transition-colors ${isActive ? 'text-yellow-500' : 'text-white/70 hover:text-white'
                      }`}
                  >
                    {category.name}
                  </span>
                </button>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>



      <style jsx>{`
        :global(.category-swiper) {
          padding: 16px 0;
        }

        :global(.category-swiper .swiper-button-prev::after),
        :global(.category-swiper .swiper-button-next::after) {
          display: none;
        }

        :global(.category-swiper .swiper-pagination) {
          display: none;
        }
      `}</style>
    </div>
  );
}
