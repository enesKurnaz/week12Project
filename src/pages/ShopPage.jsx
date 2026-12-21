import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, LayoutGrid, List, ChevronDown } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import ClientsStrip from '../components/ClientsStrip';

const categories = [
  {
    id: 1,
    title: 'CLOTHS',
    items: '5 Items',
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 2,
    title: 'CLOTHS',
    items: '5 Items',
    image:
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 3,
    title: 'CLOTHS',
    items: '5 Items',
    image:
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 4,
    title: 'CLOTHS',
    items: '5 Items',
    image:
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 5,
    title: 'CLOTHS',
    items: '5 Items',
    image:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=500&q=80',
  },
];

const shopProducts = [
  {
    id: 1,
    title: 'Graphic Design',
    department: 'English Department',
    oldPrice: '$16.48',
    price: '$6.48',
    colors: ['#23A6F0', '#23856D', '#E77C40', '#252B42'],
    image:
      'https://images.unsplash.com/photo-1507680434567-5739c80be1ac?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 2,
    title: 'Graphic Design',
    department: 'English Department',
    oldPrice: '$16.48',
    price: '$6.48',
    colors: ['#23A6F0', '#23856D', '#E77C40', '#252B42'],
    image:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 3,
    title: 'Graphic Design',
    department: 'English Department',
    oldPrice: '$16.48',
    price: '$6.48',
    colors: ['#23A6F0', '#23856D', '#E77C40', '#252B42'],
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 4,
    title: 'Graphic Design',
    department: 'English Department',
    oldPrice: '$16.48',
    price: '$6.48',
    colors: ['#23A6F0', '#23856D', '#E77C40', '#252B42'],
    image:
      'https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=600&q=80',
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
      'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 7,
    title: 'Graphic Design',
    department: 'English Department',
    oldPrice: '$16.48',
    price: '$6.48',
    colors: ['#23A6F0', '#23856D', '#E77C40', '#252B42'],
    image:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 8,
    title: 'Graphic Design',
    department: 'English Department',
    oldPrice: '$16.48',
    price: '$6.48',
    colors: ['#23A6F0', '#23856D', '#E77C40', '#252B42'],
    image:
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 9,
    title: 'Graphic Design',
    department: 'English Department',
    oldPrice: '$16.48',
    price: '$6.48',
    colors: ['#23A6F0', '#23856D', '#E77C40', '#252B42'],
    image:
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 10,
    title: 'Graphic Design',
    department: 'English Department',
    oldPrice: '$16.48',
    price: '$6.48',
    colors: ['#23A6F0', '#23856D', '#E77C40', '#252B42'],
    image:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 11,
    title: 'Graphic Design',
    department: 'English Department',
    oldPrice: '$16.48',
    price: '$6.48',
    colors: ['#23A6F0', '#23856D', '#E77C40', '#252B42'],
    image:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 12,
    title: 'Graphic Design',
    department: 'English Department',
    oldPrice: '$16.48',
    price: '$6.48',
    colors: ['#23A6F0', '#23856D', '#E77C40', '#252B42'],
    image:
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=600&q=80',
  },
];

export default function ShopPage() {
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('popularity');
  const [currentPage, setCurrentPage] = useState(2);

  return (
    <div className="w-full flex flex-col bg-white">
      {/* 1. Üst Başlık ve Breadcrumb + 5 Kategori Kartı */}
      <section className="w-full bg-light-gray pb-12">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col lg:flex-row items-center justify-between gap-6">
          <h1 className="text-2xl font-bold text-dark">Shop</h1>

          <nav className="flex items-center gap-3 text-sm font-bold">
            <Link to="/" className="text-dark hover:opacity-80">
              Home
            </Link>
            <ChevronRight className="w-4 h-4 text-[#BDBDBD]" />
            <span className="text-[#BDBDBD]">Shop</span>
          </nav>
        </div>

        {/* 5 Kategori Kartı */}
        <div className="max-w-6xl mx-auto px-6 flex flex-col lg:flex-row gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to="/shop"
              className="relative w-full lg:w-1/5 h-[300px] lg:h-[223px] overflow-hidden flex items-center justify-center group"
            >
              <img
                src={cat.image}
                alt={cat.title}
                className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-[#212121]/35 group-hover:bg-[#212121]/45 transition-colors" />
              <div className="relative z-10 flex flex-col items-center text-white gap-2">
                <h2 className="text-base font-bold tracking-wide">
                  {cat.title}
                </h2>
                <span className="text-sm">{cat.items}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 2. Filtre ve Görünüm Çubuğu */}
      <section className="w-full bg-white py-6 px-6">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
          <p className="text-sm font-bold text-muted">Showing all 12 results</p>

          <div className="flex items-center gap-4">
            <span className="text-sm font-bold text-muted">Views:</span>
            <button
              type="button"
              aria-label="Card view"
              onClick={() => setViewMode('grid')}
              className={`p-3 rounded border cursor-pointer transition-colors ${
                viewMode === 'grid'
                  ? 'border-[#ECECEC] text-dark bg-[#F9F9F9]'
                  : 'border-[#ECECEC] text-muted hover:text-dark'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="List view"
              onClick={() => setViewMode('list')}
              className={`p-3 rounded border cursor-pointer transition-colors ${
                viewMode === 'list'
                  ? 'border-[#ECECEC] text-dark bg-[#F9F9F9]'
                  : 'border-[#ECECEC] text-muted hover:text-dark'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="relative flex items-center">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort products"
                className="appearance-none bg-[#F9F9F9] border border-[#DDDDDD] rounded px-4 pr-10 py-3 text-sm text-muted outline-none cursor-pointer"
              >
                <option value="popularity">Popularity</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
              <ChevronDown className="w-4 h-4 text-muted absolute right-3 pointer-events-none" />
            </div>

            <button
              type="button"
              className="bg-primary hover:opacity-90 text-white text-sm font-bold px-6 py-3 rounded transition-opacity cursor-pointer"
            >
              Filter
            </button>
          </div>
        </div>
      </section>

      {/* 3. 12 Ürün Listesi */}
      <section className="w-full bg-white py-10 px-6">
        <div
          className={`max-w-6xl mx-auto flex flex-wrap gap-7 ${
            viewMode === 'list' ? 'flex-col items-center' : 'justify-center'
          }`}
        >
          {shopProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* 4. Sayfalama (Pagination) */}
        <div className="max-w-6xl mx-auto pt-12 pb-6 flex justify-center">
          <div className="inline-flex items-center rounded-md border border-[#BDBDBD] overflow-hidden shadow-xs text-sm font-bold">
            <button
              type="button"
              onClick={() => setCurrentPage(1)}
              className="px-6 py-5 bg-[#F3F3F3] text-[#BDBDBD] hover:text-dark border-r border-[#E8E8E8] cursor-pointer"
            >
              First
            </button>

            {[1, 2, 3].map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => setCurrentPage(page)}
                className={`px-5 py-5 border-r border-[#E8E8E8] cursor-pointer transition-colors ${
                  currentPage === page
                    ? 'bg-primary text-white'
                    : 'bg-white text-primary hover:bg-[#F9F9F9]'
                }`}
              >
                {page}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setCurrentPage((prev) => (prev < 3 ? prev + 1 : 3))}
              className="px-6 py-5 bg-white text-primary hover:bg-[#F9F9F9] cursor-pointer"
            >
              Next
            </button>
          </div>
        </div>
      </section>

      {/* 5. Marka Logoları */}
      <ClientsStrip />
    </div>
  );
}