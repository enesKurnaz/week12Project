import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ChevronRight, LayoutGrid, List, ChevronDown } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import ClientsStrip from '../components/ClientsStrip';
import Pagination from '../components/Pagination';
import { getCategoryPath } from '../utils/categoryUrl';

const API_BASE_URL = 'https://workintech-fe-ecommerce.onrender.com';
const LIMIT = 25;
const FALLBACK_CATEGORY_IMG =
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=500&q=80';

export default function ShopPage() {
  const { categoryId } = useParams();
  const categories = useSelector((state) => state.global?.categories || []);

  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('');
  const [filterInput, setFilterInput] = useState('');
  const [appliedFilter, setAppliedFilter] = useState('');

  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const topCategories = [...categories]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 5);

  const activeCategory = categories.find(
    (cat) => String(cat.id) === String(categoryId)
  );

  const offset = (currentPage - 1) * LIMIT;
  const totalPages = Math.ceil(total / LIMIT);

  useEffect(() => {
    setCurrentPage(1);
  }, [categoryId]);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProducts() {
      setLoading(true);
      setError('');

      try {
        const params = new URLSearchParams({
          limit: String(LIMIT),
          offset: String(offset),
        });

        if (categoryId) params.append('category', categoryId);
        if (sortBy) params.append('sort', sortBy);
        if (appliedFilter) params.append('filter', appliedFilter);

        const res = await fetch(
          `${API_BASE_URL}/products?${params.toString()}`,
          { signal: controller.signal }
        );

        if (!res.ok) {
          throw new Error(`HTTP error: ${res.status}`);
        }

        const data = await res.json();

        const mappedProducts = (data.products || []).map((item) => ({
          id: item.id,
          title: item.name,
          department: item.description,
          oldPrice: `$${(item.price * 1.2).toFixed(2)}`,
          price: `$${Number(item.price).toFixed(2)}`,
          colors: ['#23A6F0', '#23856D', '#E77C40', '#252B42'],
          image:
            item.images?.[0]?.url ||
            'https://images.unsplash.com/photo-1507680434567-5739c80be1ac?auto=format&fit=crop&w=600&q=80',
        }));

        setProducts(mappedProducts);
        setTotal(data.total || 0);
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.error('Products fetch error:', err);
          setError('Products could not be loaded. Please try again.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchProducts();

    return () => controller.abort();
  }, [offset, sortBy, appliedFilter, categoryId]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
    setCurrentPage(1);
  };

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    setAppliedFilter(filterInput.trim());
    setCurrentPage(1);
  };

  return (
    <div className="w-full flex flex-col bg-white">
      {/* 1. Üst Başlık, Breadcrumb ve En Yüksek Rating'li 5 Kategori */}
      <section className="w-full bg-light-gray pb-12">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col lg:flex-row items-center justify-between gap-6">
          <h1 className="text-2xl font-bold text-dark">
            {activeCategory ? activeCategory.title : 'Shop'}
          </h1>

          <nav className="flex items-center gap-3 text-sm font-bold">
            <Link to="/" className="text-dark hover:opacity-80">
              Home
            </Link>
            <ChevronRight className="w-4 h-4 text-[#BDBDBD]" />
            {activeCategory ? (
              <>
                <Link to="/shop" className="text-dark hover:opacity-80">
                  Shop
                </Link>
                <ChevronRight className="w-4 h-4 text-[#BDBDBD]" />
                <span className="text-[#BDBDBD]">{activeCategory.title}</span>
              </>
            ) : (
              <span className="text-[#BDBDBD]">Shop</span>
            )}
          </nav>
        </div>

        {/* İlk 5 Kategori Kartı (Rating'e Göre) */}
        <div className="max-w-6xl mx-auto px-6 flex flex-col lg:flex-row gap-4">
          {topCategories.map((cat) => (
            <Link
              key={cat.id}
              to={getCategoryPath(cat)}
              className="relative w-full lg:w-1/5 h-[300px] lg:h-[223px] overflow-hidden flex items-center justify-center group"
            >
              <img
                src={cat.img || FALLBACK_CATEGORY_IMG}
                alt={cat.title}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = FALLBACK_CATEGORY_IMG;
                }}
                className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-[#212121]/40 group-hover:bg-[#212121]/50 transition-colors" />
              <div className="relative z-10 flex flex-col items-center text-center text-white gap-1 px-2">
                <span className="text-xs font-semibold uppercase opacity-90">
                  {cat.gender === 'k' ? 'Kadın' : 'Erkek'}
                </span>
                <h2 className="text-base font-bold tracking-wide uppercase">
                  {cat.title}
                </h2>
                <span className="text-sm font-medium">★ {cat.rating}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 2. Filtre ve Görünüm Çubuğu */}
      <section className="w-full bg-white py-6 px-6">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
          <p className="text-sm font-bold text-muted">
            Showing {products.length} of {total} results
          </p>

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

          <form
            onSubmit={handleFilterSubmit}
            className="flex flex-wrap items-center justify-center gap-3"
          >
            <input
              type="text"
              value={filterInput}
              onChange={(e) => setFilterInput(e.target.value)}
              placeholder="Search products..."
              className="bg-[#F9F9F9] border border-[#DDDDDD] rounded px-4 py-3 text-sm text-dark outline-none w-44"
            />

            <div className="relative flex items-center">
              <select
                value={sortBy}
                onChange={handleSortChange}
                aria-label="Sort products"
                className="appearance-none bg-[#F9F9F9] border border-[#DDDDDD] rounded px-4 pr-10 py-3 text-sm text-muted outline-none cursor-pointer"
              >
                <option value="">Sort By</option>
                <option value="price:asc">Price: Low to High</option>
                <option value="price:desc">Price: High to Low</option>
                <option value="rating:asc">Rating: Low to High</option>
                <option value="rating:desc">Rating: High to Low</option>
              </select>
              <ChevronDown className="w-4 h-4 text-muted absolute right-3 pointer-events-none" />
            </div>

            <button
              type="submit"
              className="bg-primary hover:opacity-90 text-white text-sm font-bold px-6 py-3 rounded transition-opacity cursor-pointer"
            >
              Filter
            </button>
          </form>
        </div>
      </section>

      {/* 3. Ürün Listesi ve Sayfalama */}
      <section className="w-full bg-white py-10 px-6">
        {loading && (
          <div className="max-w-6xl mx-auto py-16 flex justify-center">
            <p className="text-base font-bold text-muted">Loading products...</p>
          </div>
        )}

        {!loading && error && (
          <div className="max-w-6xl mx-auto py-16 flex justify-center">
            <p className="text-base font-bold text-danger">{error}</p>
          </div>
        )}

        {!loading && !error && products.length === 0 && (
          <div className="max-w-6xl mx-auto py-16 flex justify-center">
            <p className="text-base font-bold text-muted">No products found.</p>
          </div>
        )}

        {!loading && !error && products.length > 0 && (
          <div
            className={`max-w-6xl mx-auto flex flex-wrap gap-7 ${
              viewMode === 'list' ? 'flex-col items-center' : 'justify-center'
            }`}
          >
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          disabled={loading}
        />
      </section>

      {/* 4. Marka Logoları */}
      <ClientsStrip />
    </div>
  );
}