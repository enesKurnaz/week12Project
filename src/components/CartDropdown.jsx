import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ShoppingCart } from 'lucide-react';

function getNumericPrice(price) {
  if (typeof price === 'number') return price;
  const parsed = parseFloat(String(price || '0').replace(/[^0-9.]/g, ''));
  return Number.isNaN(parsed) ? 0 : parsed;
}

export default function CartDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const cart = useSelector((state) => state.shoppingCart?.cart || []);
  const totalCount = cart.reduce((sum, item) => sum + item.count, 0);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={dropdownRef} className="relative flex items-center">
      <button
        type="button"
        aria-label="Shopping Cart"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center gap-1.5 cursor-pointer hover:opacity-80 outline-none focus-visible:ring-2 focus-visible:ring-[#23A6F0] rounded px-1 py-0.5"
      >
        <ShoppingCart className="w-4 h-4 text-[#23A6F0]" />
        <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#23A6F0] text-white text-xs font-bold">
          {totalCount}
        </span>
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-3 w-80 sm:w-96 bg-white rounded-md shadow-xl border border-[#ECECEC] z-50 text-left">
          {/* Başlık */}
          <div className="px-4 py-3 border-b border-[#ECECEC] bg-[#FAFAFA] rounded-t-md">
            <h3 className="text-sm font-bold text-[#252B42]">
              Sepetim ({totalCount} Ürün)
            </h3>
          </div>

          {/* Ürün Listesi */}
          {cart.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm font-medium text-[#737373]">
              Sepetinizde henüz ürün bulunmuyor.
            </div>
          ) : (
            <div className="max-h-80 overflow-y-auto divide-y divide-[#ECECEC]">
              {cart.map(({ count, product }) => {
                const title = product.name || product.title || 'Ürün';
                const image =
                  product.images?.[0]?.url ||
                  product.image ||
                  'https://images.unsplash.com/photo-1507680434567-5739c80be1ac?auto=format&fit=crop&w=200&q=80';
                const unitPrice = getNumericPrice(product.price);
                const lineTotal = (unitPrice * count).toFixed(2);

                return (
                  <div
                    key={product.id}
                    className="p-4 flex items-start gap-3 hover:bg-[#FAFAFA] transition-colors"
                  >
                    <img
                      src={image}
                      alt={title}
                      className="w-16 h-20 object-cover rounded border border-[#ECECEC] shrink-0"
                    />
                    <div className="flex flex-col gap-1 min-w-0 flex-1">
                      <p className="text-sm font-bold text-[#252B42] line-clamp-2">
                        {title}
                      </p>
                      <span className="text-xs font-medium text-[#737373]">
                        Adet: {count}
                      </span>
                      <span className="text-sm font-bold text-[#23856D] mt-1">
                        ${lineTotal}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Alt Butonlar */}
          <div className="p-3 border-t border-[#ECECEC] flex items-center gap-2.5 bg-white rounded-b-md">
            <Link
              to="/cart"
              onClick={() => setIsOpen(false)}
              className="flex-1 py-2.5 px-3 text-center text-xs sm:text-sm font-bold text-[#252B42] bg-white border border-[#252B42] rounded hover:bg-[#F9F9F9] transition-colors"
            >
              Sepete Git
            </Link>
            <Link
              to="/order"
              onClick={() => setIsOpen(false)}
              className="flex-1 py-2.5 px-3 text-center text-xs sm:text-sm font-bold text-white bg-[#23A6F0] rounded hover:opacity-90 transition-opacity"
            >
              Siparişi Tamamla
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}