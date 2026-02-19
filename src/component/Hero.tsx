import React from 'react';
import { Play, Plus } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import heroSlider1 from '../../public/images/hero-slider-1.png';
import heroSlider2 from '../../public/images/hero-slider-2.png';
import heroSlider3 from '../../public/images/hero-slider-3.png';
import heroSlider4 from '../../public/images/hero-slider-4.png';

const heroSlides = [
  {
    id: 1,
    title: 'STRANGER THINGS',
    rating: '8.7/10',
    year: '2022',
    rating_badge: 'USA 18+',
    image: heroSlider1,
    description: 'When a young boy disappears, his friends, family and local police go on a massive hunt to find him, only to discover a secret government experiment and terrifying supernatural forces lurking beneath the surface of their small town.'
  },
  {
    id: 2,
    title: 'THE CROWN',
    rating: '8.6/10',
    year: '2023',
    rating_badge: 'UK 15+',
    image: heroSlider2,
    description: 'The Crown follows the political rivalries and romance of Queen Elizabeth II\'s reign and the events that shaped the second half of the twentieth century.'
  },
  {
    id: 3,
    title: 'BREAKING BAD',
    rating: '9.5/10',
    year: '2013',
    rating_badge: 'USA 18+',
    image: heroSlider3,
    description: 'A high school chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine with a former student to secure his family\'s future.'
  },
  {
    id: 4,
    title: 'DARK',
    rating: '8.8/10',
    year: '2020',
    rating_badge: 'GER 15+',
    image: heroSlider4,
    description: 'When children start disappearing in a small German town, its sinister past is exposed along with the fractured relationships among four families as they search for answers.'
  }
];

export default function Hero() {
  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay, EffectFade]}
      effect="fade"
      navigation={false}
      pagination={{ clickable: false }}
      autoplay={{ delay: 5000, disableOnInteraction: false }}
      loop={true}
      className="relative w-full"
    >
      {heroSlides.map((slide) => (
        <SwiperSlide key={slide.id}>
          <div className='bg-black/10 p-3 rounded-2xl '>
            <div className="relative w-full group p-3 rounded-2xl overflow-hidden min-h-[86vh]">
              {/* Background Image with Gradient Overlay */}
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage: `url(${slide.image.src || slide.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              />

              {/* Gradient Overlays */}
              <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />


              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end px-6 md:px-12 pb-12 md:pb-20 ">
                <div className="max-w-2xl">
                  <div className="mb-6 h-16 md:h-24 flex items-center">
                    <div className="text-primary font-bold text-4xl md:text-6xl tracking-wider">
                      {slide.title}
                    </div>
                  </div>

                  {/* Meta Info */}
                  <div className="flex items-center gap-4 mb-6 text-sm md:text-base text-white/80">
                    <span className="flex items-center gap-2">
                      <span className="text-primary">★</span> {slide.rating}
                    </span>
                    <span>|</span>
                    <span>Year: {slide.year}</span>
                    <span>|</span>
                    <span className="px-2 py-1 border border-white/30 rounded">{slide.rating_badge}</span>
                  </div>

                  {/* Description */}
                  <p className="text-white/90 text-sm md:text-base leading-relaxed line-clamp-3 mb-8 max-w-xl">
                    {slide.description}
                  </p>

                  {/* Buttons */}
                  <div className="flex items-center gap-4">
                    <button className="flex items-center gap-2 px-8 py-3 bg-primary text-black font-bold rounded-lg hover:bg-yellow-400 transition transform hover:scale-105">
                      <Play size={20} fill="currentColor" />
                      Watch Now
                    </button>
                    <button className="flex items-center justify-center w-12 h-12 rounded-lg bg-black/50 backdrop-blur-md border border-white/20 text-white hover:border-primary hover:bg-black/70 transition">
                      <Plus size={24} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Gradient Vignette on Hover */}
              <div className="absolute inset-0 group-hover:bg-black/10 transition duration-300" />
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>)
}
