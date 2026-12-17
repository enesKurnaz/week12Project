import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import 'swiper/css';

const slides = [
  {
    id: 1,
    tag: 'SUMMER 2020',
    title: 'NEW COLLECTION',
    desc: 'We know how large objects will act, but things on a small scale.',
    cta: 'SHOP NOW',
    image:
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 2,
    tag: 'SUMMER 2020',
    title: 'FRESH ARRIVALS',
    desc: 'Discover curated pieces designed for everyday comfort and style.',
    cta: 'SHOP NOW',
    image:
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1400&q=80',
  },
];

export default function HeroSlider() {
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative w-full">
      <Swiper
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        loop
        className="w-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative w-full min-h-[600px] lg:min-h-[680px] bg-[#00B5DC] flex items-center overflow-hidden">
              <img
                src={slide.image}
                alt={slide.title}
                className="absolute inset-0 w-full h-full object-cover object-top opacity-85"
              />
              <div className="absolute inset-0 bg-[#00B5DC]/45" />

              <div className="relative z-10 w-full max-w-6xl mx-auto px-12 lg:px-16 flex flex-col items-center text-center lg:items-start lg:text-left gap-6 text-white">
                <span className="text-sm font-bold tracking-widest uppercase">
                  {slide.tag}
                </span>
                <h1 className="text-4xl lg:text-6xl font-bold leading-tight max-w-xl">
                  {slide.title}
                </h1>
                <p className="text-base lg:text-xl max-w-sm text-white/95">
                  {slide.desc}
                </p>
                <Link
                  to="/shop"
                  className="bg-[#2DC071] hover:bg-[#25a660] text-white font-bold text-base lg:text-lg px-10 py-3.5 rounded transition-colors"
                >
                  {slide.cta}
                </Link>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Prev / Next Arrows */}
      <button
        type="button"
        aria-label="Previous slide"
        onClick={() => swiperRef.current?.slidePrev()}
        className="absolute left-3 lg:left-6 top-1/2 -translate-y-1/2 z-20 text-white p-2 hover:opacity-80 cursor-pointer"
      >
        <ChevronLeft className="w-8 h-8 lg:w-10 lg:h-10" />
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={() => swiperRef.current?.slideNext()}
        className="absolute right-3 lg:right-6 top-1/2 -translate-y-1/2 z-20 text-white p-2 hover:opacity-80 cursor-pointer"
      >
        <ChevronRight className="w-8 h-8 lg:w-10 lg:h-10" />
      </button>

      {/* Bottom Indicator Bars */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1">
        {slides.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            aria-label={`Go to slide ${idx + 1}`}
            onClick={() => swiperRef.current?.slideToLoop(idx)}
            className={`h-2 w-14 transition-opacity cursor-pointer ${
              activeIndex === idx ? 'bg-white' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
    </section>
  );
}