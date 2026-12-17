import { Link } from 'react-router-dom';
import { Clock, TrendingUp, ChevronRight } from 'lucide-react';
import HeroSlider from '../components/HeroSlider';
import ProductCard from '../components/ProductCard';
import VitaSlider from '../components/VitaSlider';

const products = [
  {
    id: 1,
    title: 'Graphic Design',
    department: 'English Department',
    oldPrice: '$16.48',
    price: '$6.48',
    colors: ['#23A6F0', '#23856D', '#E77C40', '#252B42'],
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 2,
    title: 'Graphic Design',
    department: 'English Department',
    oldPrice: '$16.48',
    price: '$6.48',
    colors: ['#23A6F0', '#23856D', '#E77C40', '#252B42'],
    image:
      'https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 3,
    title: 'Graphic Design',
    department: 'English Department',
    oldPrice: '$16.48',
    price: '$6.48',
    colors: ['#23A6F0', '#23856D', '#E77C40', '#252B42'],
    image:
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 4,
    title: 'Graphic Design',
    department: 'English Department',
    oldPrice: '$16.48',
    price: '$6.48',
    colors: ['#23A6F0', '#23856D', '#E77C40', '#252B42'],
    image:
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 5,
    title: 'Graphic Design',
    department: 'English Department',
    oldPrice: '$16.48',
    price: '$6.48',
    colors: ['#23A6F0', '#23856D', '#E77C40', '#252B42'],
    image:
      'https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 6,
    title: 'Graphic Design',
    department: 'English Department',
    oldPrice: '$16.48',
    price: '$6.48',
    colors: ['#23A6F0', '#23856D', '#E77C40', '#252B42'],
    image:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 7,
    title: 'Graphic Design',
    department: 'English Department',
    oldPrice: '$16.48',
    price: '$6.48',
    colors: ['#23A6F0', '#23856D', '#E77C40', '#252B42'],
    image:
      'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 8,
    title: 'Graphic Design',
    department: 'English Department',
    oldPrice: '$16.48',
    price: '$6.48',
    colors: ['#23A6F0', '#23856D', '#E77C40', '#252B42'],
    image:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
  },
];

const posts = [
  {
    id: 1,
    title: "Loudest à la Madison #1 (L'integral)",
    desc: "We focus on ergonomics and meeting you where you work. It's only a keystroke away.",
    date: '22 April 2021',
    comments: '10 comments',
    image:
      'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 2,
    title: "Loudest à la Madison #1 (L'integral)",
    desc: "We focus on ergonomics and meeting you where you work. It's only a keystroke away.",
    date: '22 April 2021',
    comments: '10 comments',
    image:
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 3,
    title: "Loudest à la Madison #1 (L'integral)",
    desc: "We focus on ergonomics and meeting you where you work. It's only a keystroke away.",
    date: '22 April 2021',
    comments: '10 comments',
    image:
      'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=700&q=80',
  },
];

export default function HomePage() {
  return (
    <div className="w-full flex flex-col">
      {/* 1. Hero Slider */}
      <HeroSlider />

      {/* 2. Editor's Pick */}
      <section className="w-full bg-[#FAFAFA] py-20 px-6">
        <div className="max-w-6xl mx-auto flex flex-col items-center gap-12">
          <div className="flex flex-col items-center text-center gap-2">
            <h2 className="text-2xl font-bold text-[#252B42]">EDITOR&apos;S PICK</h2>
            <p className="text-sm text-[#737373]">
              Problems trying to resolve the conflict between
            </p>
          </div>

          <div className="w-full flex flex-col lg:flex-row gap-7">
            {/* MEN */}
            <Link
              to="/shop"
              className="relative w-full lg:w-1/2 h-[500px] overflow-hidden group"
            >
              <img
                src="https://images.unsplash.com/photo-1507680434567-5739c80be1ac?auto=format&fit=crop&w=800&q=80"
                alt="Men"
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute bottom-6 left-6 bg-white text-[#252B42] font-bold text-base px-12 py-3">
                MEN
              </span>
            </Link>

            {/* WOMEN */}
            <Link
              to="/shop"
              className="relative w-full lg:w-1/4 h-[500px] overflow-hidden group"
            >
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80"
                alt="Women"
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute bottom-6 left-6 bg-white text-[#252B42] font-bold text-base px-10 py-3">
                WOMEN
              </span>
            </Link>

            {/* ACCESSORIES + KIDS */}
            <div className="w-full lg:w-1/4 flex flex-col gap-4 h-[500px]">
              <Link
                to="/shop"
                className="relative w-full flex-1 overflow-hidden group"
              >
                <img
                  src="https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=600&q=80"
                  alt="Accessories"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute bottom-5 left-5 bg-white text-[#252B42] font-bold text-base px-6 py-3">
                  ACCESSORIES
                </span>
              </Link>

              <Link
                to="/shop"
                className="relative w-full flex-1 overflow-hidden group"
              >
                <img
                  src="https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=600&q=80"
                  alt="Kids"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute bottom-5 left-5 bg-white text-[#252B42] font-bold text-base px-10 py-3">
                  KIDS
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Bestseller Products */}
      <section className="w-full bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto flex flex-col items-center gap-12">
          <div className="flex flex-col items-center text-center gap-2">
            <span className="text-xl text-[#737373]">Featured Products</span>
            <h2 className="text-2xl font-bold text-[#252B42]">
              BESTSELLER PRODUCTS
            </h2>
            <p className="text-sm text-[#737373]">
              Problems trying to resolve the conflict between
            </p>
          </div>

          <div className="w-full flex flex-wrap justify-center gap-7">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Vita Classic Product Slider */}
      <VitaSlider />

      {/* 5. Part of the Neural Universe */}
      <section className="w-full bg-white pt-16 lg:pt-0 px-6 lg:px-0">
        <div className="max-w-6xl mx-auto flex flex-col-reverse lg:flex-row items-center gap-10 lg:gap-16">
          <div className="w-full lg:w-1/2 flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=900&q=80"
              alt="Part of the Neural Universe"
              className="w-full max-w-lg lg:max-w-none h-[420px] lg:h-[580px] object-cover"
            />
          </div>

          <div className="w-full lg:w-1/2 flex flex-col items-center text-center lg:items-start lg:text-left gap-6 lg:pr-12">
            <span className="text-base font-bold text-[#BDBDBD] tracking-wider uppercase">
              SUMMER 2020
            </span>
            <h2 className="text-4xl font-bold text-[#252B42] leading-snug max-w-md">
              Part of the Neural Universe
            </h2>
            <p className="text-xl text-[#737373] max-w-sm">
              We know how large objects will act, but things on a small scale.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
              <Link
                to="/shop"
                className="bg-[#23A6F0] lg:bg-[#2DC071] hover:opacity-90 text-white text-sm font-bold px-10 py-3.5 rounded transition-opacity"
              >
                BUY NOW
              </Link>
              <Link
                to="/about"
                className="border border-[#23A6F0] lg:border-[#2DC071] text-[#23A6F0] lg:text-[#2DC071] hover:opacity-80 text-sm font-bold px-10 py-3.5 rounded transition-opacity"
              >
                READ MORE
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Featured Posts */}
      <section className="w-full bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto flex flex-col items-center gap-14">
          <div className="flex flex-col items-center text-center gap-2.5 max-w-md">
            <span className="text-sm font-bold text-[#23A6F0]">
              Practice Advice
            </span>
            <h2 className="text-4xl font-bold text-[#252B42]">
              Featured Posts
            </h2>
            <p className="text-sm text-[#737373]">
              Problems trying to resolve the conflict between the two major
              realms of Classical physics: Newtonian mechanics
            </p>
          </div>

          <div className="w-full flex flex-col lg:flex-row gap-6">
            {posts.map((post) => (
              <article
                key={post.id}
                className="w-full lg:w-1/3 flex flex-col bg-white shadow-sm border border-[#F0F0F0]"
              >
                <div className="relative w-full h-72 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-5 left-5 bg-[#E74040] text-white text-xs font-bold px-3 py-1 rounded-sm">
                    NEW
                  </span>
                </div>

                <div className="p-6 flex flex-col gap-3.5">
                  <div className="flex items-center gap-4 text-xs">
                    <span className="text-[#8EC2F2]">Google</span>
                    <span className="text-[#737373]">Trending</span>
                    <span className="text-[#737373]">New</span>
                  </div>

                  <h3 className="text-xl text-[#252B42] leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-sm text-[#737373]">{post.desc}</p>

                  <div className="flex items-center justify-between text-xs text-[#737373] py-2">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-[#23A6F0]" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                     <TrendingUp className="w-4 h-4 text-[#23856D]" />
                      {post.comments}
                    </span>
                  </div>

                  <Link
                    to="/blog"
                    className="flex items-center gap-1.5 text-sm font-bold text-[#737373] hover:text-[#252B42]"
                  >
                    <span>Learn More</span>
                    <ChevronRight className="w-4 h-4 text-[#23A6F0]" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}