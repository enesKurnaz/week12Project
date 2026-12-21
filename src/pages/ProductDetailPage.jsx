import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Star,
  Heart,
  ShoppingCart,
  Eye,
} from 'lucide-react';
import ProductCard from '../components/ProductCard';
import ClientsStrip from '../components/ClientsStrip';

const galleryImages = [
  {
    id: 1,
    alt: 'Floating Phone yellow armchair view',
    url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 2,
    alt: 'Minimal chair detail view',
    url: 'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=900&q=80',
  },
];

const colorOptions = ['#23A6F0', '#2DC071', '#E77C40', '#252B42'];

const bestsellerProducts = [
  {
    id: 1,
    title: 'Graphic Design',
    department: 'English Department',
    oldPrice: '$16.48',
    price: '$6.48',
    image:
      'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 2,
    title: 'Graphic Design',
    department: 'English Department',
    oldPrice: '$16.48',
    price: '$6.48',
    image:
      'https://images.unsplash.com/photo-1584346133934-a3afd2a33c4c?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 3,
    title: 'Graphic Design',
    department: 'English Department',
    oldPrice: '$16.48',
    price: '$6.48',
    image:
      'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 4,
    title: 'Graphic Design',
    department: 'English Department',
    oldPrice: '$16.48',
    price: '$6.48',
    image:
      'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 5,
    title: 'Graphic Design',
    department: 'English Department',
    oldPrice: '$16.48',
    price: '$6.48',
    image:
      'https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 6,
    title: 'Graphic Design',
    department: 'English Department',
    oldPrice: '$16.48',
    price: '$6.48',
    image:
      'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 7,
    title: 'Graphic Design',
    department: 'English Department',
    oldPrice: '$16.48',
    price: '$6.48',
    image:
      'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 8,
    title: 'Graphic Design',
    department: 'English Department',
    oldPrice: '$16.48',
    price: '$6.48',
    image:
      'https://images.unsplash.com/photo-1584346133934-a3afd2a33c4c?auto=format&fit=crop&w=600&q=80',
  },
];

const listItemsFirst = [
  'the quick fox jumps over the lazy dog',
  'the quick fox jumps over the lazy dog',
  'the quick fox jumps over the lazy dog',
  'the quick fox jumps over the lazy dog',
];

const listItemsSecond = [
  'the quick fox jumps over the lazy dog',
  'the quick fox jumps over the lazy dog',
  'the quick fox jumps over the lazy dog',
];

export default function ProductDetailPage() {
  const { id } = useParams();
  const [activeImage, setActiveImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(colorOptions[0]);
  const [activeTab, setActiveTab] = useState('description');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const handlePrev = () => {
    setActiveImage((prev) =>
      prev === 0 ? galleryImages.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveImage((prev) =>
      prev === galleryImages.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="w-full flex flex-col bg-white">
      {/* 1. Breadcrumb */}
      <section className="w-full bg-light-gray py-6 px-6">
        <nav className="max-w-6xl mx-auto flex items-center justify-center lg:justify-start gap-3 text-sm font-bold">
          <Link to="/" className="text-dark hover:opacity-80">
            Home
          </Link>
          <ChevronRight className="w-4 h-4 text-[#BDBDBD]" />
          <Link to="/shop" className="text-[#BDBDBD] hover:text-dark">
            Shop
          </Link>
        </nav>
      </section>

      {/* 2. Ürün Görselleri & Bilgileri */}
      <section className="w-full bg-light-gray pb-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-10 lg:gap-12">
          {/* Sol Blok: Ana Slider ve Küçük Önizlemeler */}
          <div className="w-full lg:w-[48%] flex flex-col gap-5">
            <div className="relative w-full h-[300px] sm:h-[380px] lg:h-[450px] overflow-hidden bg-white">
              <img
                src={galleryImages[activeImage].url}
                alt={galleryImages[activeImage].alt}
                className="w-full h-full object-cover"
              />

              <button
                type="button"
                aria-label="Previous image"
                onClick={handlePrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white p-1 hover:opacity-80 cursor-pointer drop-shadow"
              >
                <ChevronLeft className="w-9 h-9" />
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={handleNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white p-1 hover:opacity-80 cursor-pointer drop-shadow"
              >
                <ChevronRight className="w-9 h-9" />
              </button>
            </div>

            <div className="flex items-center gap-4">
              {galleryImages.map((img, idx) => (
                <button
                  key={img.id}
                  type="button"
                  aria-label={`Show image ${idx + 1}`}
                  onClick={() => setActiveImage(idx)}
                  className={`w-24 h-20 overflow-hidden cursor-pointer transition-opacity ${
                    activeImage === idx
                      ? 'opacity-100 ring-2 ring-primary'
                      : 'opacity-55 hover:opacity-85'
                  }`}
                >
                  <img
                    src={img.url}
                    alt={img.alt}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Sağ Blok: Ürün Detay Bilgisi */}
          <div className="w-full lg:w-[50%] flex flex-col items-start gap-5 pt-2">
            <h1 className="text-xl lg:text-2xl font-medium text-dark">
              Floating Phone
            </h1>

            {/* Yıldız Puanı ve Yorum Sayısı */}
            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-1 text-[#F3CD03]">
                {[1, 2, 3, 4].map((star) => (
                  <Star key={star} className="w-5 h-5 fill-[#F3CD03]" />
                ))}
                <Star className="w-5 h-5" />
              </div>
              <span className="text-sm font-bold text-muted">10 Reviews</span>
            </div>

            <p className="text-2xl font-bold text-dark">$1,139.33</p>

            <p className="text-sm font-bold text-muted">
              Availability :{' '}
              <span className="text-primary">In Stock</span>
            </p>

            <p className="text-sm text-[#858585] leading-relaxed max-w-md pt-2">
              Met minim Mollie non desert Alamo est sit cliquey dolor do met
              sent. RELIT official consequent door ENIM RELIT Mollie. Excitation
              venial consequent sent nostrum met.
            </p>

            <div className="w-full border-t border-[#BDBDBD] my-2" />

            {/* Renk Seçenekleri */}
            <div className="flex items-center gap-2.5">
              {colorOptions.map((color) => (
                <button
                  key={color}
                  type="button"
                  aria-label={`Select color ${color}`}
                  onClick={() => setSelectedColor(color)}
                  className={`w-7 h-7 rounded-full cursor-pointer transition-transform ${
                    selectedColor === color
                      ? 'ring-2 ring-offset-2 ring-dark scale-105'
                      : 'hover:scale-105'
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>

            {/* Aksiyon Butonları */}
            <div className="flex items-center flex-wrap gap-3 pt-6">
              <button
                type="button"
                className="bg-primary hover:opacity-90 text-white text-sm font-bold px-6 py-3 rounded transition-opacity cursor-pointer"
              >
                Select Options
              </button>

              <button
                type="button"
                aria-label="Add to wishlist"
                className="w-10 h-10 rounded-full bg-white border border-[#E8E8E8] flex items-center justify-center text-dark hover:border-primary hover:text-primary cursor-pointer transition-colors"
              >
                <Heart className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Add to cart"
                className="w-10 h-10 rounded-full bg-white border border-[#E8E8E8] flex items-center justify-center text-dark hover:border-primary hover:text-primary cursor-pointer transition-colors"
              >
                <ShoppingCart className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Quick view"
                className="w-10 h-10 rounded-full bg-white border border-[#E8E8E8] flex items-center justify-center text-dark hover:border-primary hover:text-primary cursor-pointer transition-colors"
              >
                <Eye className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Sekmeler ve Açıklama Alanı */}
      <section className="w-full bg-white py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col gap-10">
          {/* Sekme Başlıkları */}
          <div className="w-full flex items-center justify-center gap-4 sm:gap-10 border-b border-[#ECECEC] pb-6 text-xs sm:text-sm font-semibold">
            <button
              type="button"
              onClick={() => setActiveTab('description')}
              className={`cursor-pointer transition-colors ${
                activeTab === 'description'
                  ? 'text-dark font-bold'
                  : 'text-muted hover:text-dark'
              }`}
            >
              Description
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('additional')}
              className={`cursor-pointer transition-colors ${
                activeTab === 'additional'
                  ? 'text-dark font-bold'
                  : 'text-muted hover:text-dark'
              }`}
            >
              Additional Information
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('reviews')}
              className={`cursor-pointer transition-colors ${
                activeTab === 'reviews'
                  ? 'text-dark font-bold'
                  : 'text-muted hover:text-dark'
              }`}
            >
              Reviews <span className="text-secondary font-bold">(0)</span>
            </button>
          </div>

          {/* Sekme İçeriği */}
          {activeTab === 'description' && (
            <div className="w-full flex flex-col lg:flex-row gap-10 lg:gap-8">
              {/* Sol Görsel (Hafif Gölge Çerçeve Efektiyle) */}
              <div className="w-full lg:w-[32%] flex">
                <div className="relative w-full pb-3 pr-3">
                  <div className="absolute bottom-0 right-0 top-3 left-3 bg-[#C4C4C4]/20 rounded-md" />
                  <img
                    src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=700&q=80"
                    alt="Interior decoration detail"
                    className="relative z-10 w-full h-[340px] lg:h-[380px] object-cover rounded-md"
                  />
                </div>
              </div>

              {/* Orta Metin Sütunu */}
              <div className="w-full lg:w-[34%] flex flex-col gap-5 text-sm text-muted leading-relaxed">
                <h2 className="text-2xl font-bold text-dark">
                  the quick fox jumps over
                </h2>
                <p>
                  Met minim Mollie non desert Alamo est sit cliquey dolor do met
                  sent. RELIT official consequent door ENIM RELIT Mollie.
                  Excitation venial consequent sent nostrum met.
                </p>
                <p>
                  Met minim Mollie non desert Alamo est sit cliquey dolor do met
                  sent. RELIT official consequent door ENIM RELIT Mollie.
                  Excitation venial consequent sent nostrum met.
                </p>
                <p>
                  Met minim Mollie non desert Alamo est sit cliquey dolor do met
                  sent. RELIT official consequent door ENIM RELIT Mollie.
                  Excitation venial consequent sent nostrum met.
                </p>
              </div>

              {/* Sağ Liste Sütunu */}
              <div className="w-full lg:w-[34%] flex flex-col gap-7">
                <div className="flex flex-col gap-4">
                  <h2 className="text-2xl font-bold text-dark">
                    the quick fox jumps over
                  </h2>
                  <ul className="flex flex-col gap-3 text-sm font-bold text-muted">
                    {listItemsFirst.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-3">
                        <ChevronRight className="w-4 h-4 shrink-0 text-[#BDBDBD]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-4">
                  <h2 className="text-2xl font-bold text-dark">
                    the quick fox jumps over
                  </h2>
                  <ul className="flex flex-col gap-3 text-sm font-bold text-muted">
                    {listItemsSecond.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-3">
                        <ChevronRight className="w-4 h-4 shrink-0 text-[#BDBDBD]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'additional' && (
            <div className="w-full max-w-2xl mx-auto flex flex-col gap-3 text-sm text-muted py-6">
              <div className="flex justify-between border-b border-[#ECECEC] pb-2">
                <span className="font-bold text-dark">Material</span>
                <span>Solid wood &amp; fabric upholstery</span>
              </div>
              <div className="flex justify-between border-b border-[#ECECEC] pb-2">
                <span className="font-bold text-dark">Color Options</span>
                <span>Blue, Green, Orange, Navy</span>
              </div>
              <div className="flex justify-between border-b border-[#ECECEC] pb-2">
                <span className="font-bold text-dark">Availability</span>
                <span>In Stock</span>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="w-full flex flex-col items-center text-center gap-2 py-8 text-muted">
              <p className="text-base font-bold text-dark">No reviews yet</p>
              <p className="text-sm">Be the first to review this product.</p>
            </div>
          )}
        </div>
      </section>

      {/* 4. BESTSELLER PRODUCTS */}
      <section className="w-full bg-light-gray py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col gap-8">
          <h2 className="text-2xl font-bold text-dark text-center lg:text-left border-b border-[#ECECEC] pb-6">
            BESTSELLER PRODUCTS
          </h2>

          <div className="w-full flex flex-wrap justify-center lg:justify-between gap-6">
            {bestsellerProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                align="left"
                showColors={false}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Marka Logoları */}
      <ClientsStrip />
    </div>
  );
}