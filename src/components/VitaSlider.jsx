import { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import 'swiper/css';

const vitaSlides = [
  {
    id: 1,
    tag: 'SUMMER 2020',
    title: 'Vita Classic Product',
    desc: 'We know how large objects will act, We know how are objects will act, We know',
    price: '$16.48',
    image:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    tag: 'SUMMER 2020',
    title: 'Vita Minimal Series',
    desc: 'Crafted essentials built for clean silhouettes and everyday wear.',
    price: '$19.99',
    image:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80',
  },
];

export default function VitaSlider() {
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative w-full bg-[#23856D]">
      <Swiper
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        loop
        className="w-full"
      >
        {vitaSlides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="w-full max-w-6xl mx-auto px-10 lg:px-16 pt-20 lg:pt-16 flex flex-col lg:flex-row items-center justify-between gap-10">
              <div className="flex flex-col items-center text-center lg:items-start lg:text-left gap-6 text-white max-w-md pb-4 lg:pb-16">
                <span className="text-base tracking-wider uppercase">
                  {slide.tag}
                </span>
                <h2 className="text-4xl lg:text-6xl font-bold leading-tight">
                  {slide.title}
                </h2>
                <p className="text-sm lg:text-base text-white/90 max-w-sm">
                  {slide.desc}
                </p>

                <div className="flex flex-col lg:flex-row items-center gap-6 pt-2">
                  <span className="text-2xl font-bold">{slide.price}</span>
                  <button
                    type="button"
                    className="bg-[#2DC071] hover:bg-[#25a660] text-white text-sm font-bold px-10 py-3.5 rounded transition-colors cursor-pointer"
                  >
                    ADD TO CART
                  </button>
                </div>
              </div>

              <div className="w-full max-w-sm lg:max-w-md flex justify-center self-end">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-[380px] lg:h-[520px] object-cover object-top rounded-t-md"
                />
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <button
        type="button"
        aria-label="Previous product slide"
        onClick={() => swiperRef.current?.slidePrev()}
        className="absolute left-3 lg:left-6 top-1/2 -translate-y-1/2 z-20 text-white p-2 hover:opacity-80 cursor-pointer"
      >
        <ChevronLeft className="w-8 h-8 lg:w-10 lg:h-10" />
      </button>
      <button
        type="button"
        aria-label="Next product slide"
        onClick={() => swiperRef.current?.slideNext()}
        className="absolute right-3 lg:right-6 top-1/2 -translate-y-1/2 z-20 text-white p-2 hover:opacity-80 cursor-pointer"
      >
        <ChevronRight className="w-8 h-8 lg:w-10 lg:h-10" />
      </button>

      <div className="hidden lg:flex absolute bottom-8 left-1/2 -translate-x-1/2 z-20 items-center gap-1">
        {vitaSlides.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            aria-label={`Go to product slide ${idx + 1}`}
            onClick={() => swiperRef.current?.slideToLoop(idx)}
            className={`h-2 w-14 cursor-pointer ${
              activeIndex === idx ? 'bg-white' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
    </section>
  );
}