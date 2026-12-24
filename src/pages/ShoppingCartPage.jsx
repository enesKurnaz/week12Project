import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  ChevronRight,
  Minus,
  Plus,
  Trash2,
  ShoppingCart,
  Truck,
  ArrowLeft,
} from 'lucide-react';
import {
  updateCartItemCount,
  removeFromCart,
  toggleCartItem,
  setCart,
} from '../store/actions/shoppingCartActions';

const FALLBACK_PRODUCT_IMG =
  'https://images.unsplash.com/photo-1507680434567-5739c80be1ac?auto=format&fit=crop&w=200&q=80';

function getNumericPrice(price) {
  if (typeof price === 'number') return price;
  const parsed = parseFloat(String(price || '0').replace(/[^0-9.]/g, ''));
  return Number.isNaN(parsed) ? 0 : parsed;
}

export default function ShoppingCartPage() {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.shoppingCart?.cart || []);

  const totalItemCount = cart.reduce((sum, item) => sum + item.count, 0);
  const allChecked = cart.length > 0 && cart.every((item) => item.checked);

  const selectedItems = cart.filter((item) => item.checked);
  const selectedCount = selectedItems.reduce((sum, item) => sum + item.count, 0);
  const totalPayment = selectedItems.reduce(
    (sum, item) => sum + getNumericPrice(item.product.price) * item.count,
    0
  );

  const handleToggleAll = () => {
    const nextChecked = !allChecked;
    dispatch(setCart(cart.map((item) => ({ ...item, checked: nextChecked }))));
  };
const handleRemoveSelected = () => {
    dispatch(setCart(cart.filter((item) => !item.checked)));
  };
  return (
    <div className="w-full flex flex-col bg-[#FAFAFA] min-h-[70vh]">
      {/* Üst Başlık ve Breadcrumb */}
      <section className="w-full bg-white border-b border-[#ECECEC]">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-[#252B42]">Shopping Cart</h1>
            <span className="px-2.5 py-0.5 rounded-full bg-[#23A6F0]/10 text-[#23A6F0] text-xs font-bold">
              {totalItemCount} {totalItemCount === 1 ? 'Item' : 'Items'}
            </span>
          </div>

          <nav className="flex items-center gap-3 text-sm font-bold">
            <Link to="/" className="text-[#252B42] hover:opacity-80">
              Home
            </Link>
            <ChevronRight className="w-4 h-4 text-[#BDBDBD]" />
            <Link to="/shop" className="text-[#252B42] hover:opacity-80">
              Shop
            </Link>
            <ChevronRight className="w-4 h-4 text-[#BDBDBD]" />
            <span className="text-[#BDBDBD]">Cart</span>
          </nav>
        </div>
      </section>

      {/* İçerik */}
      <section className="max-w-6xl w-full mx-auto px-6 py-10 flex flex-col gap-6">
        {cart.length === 0 ? (
          /* Boş Sepet Durumu */
          <div className="w-full bg-white rounded-md border border-[#ECECEC] py-16 px-6 flex flex-col items-center text-center gap-4">
            <div className="w-16 h-16 rounded-full bg-[#23A6F0]/10 flex items-center justify-center">
              <ShoppingCart className="w-8 h-8 text-[#23A6F0]" />
            </div>
            <h2 className="text-xl font-bold text-[#252B42]">
              Your cart is empty
            </h2>
            <p className="text-sm text-[#737373] max-w-md">
              Looks like you haven&apos;t added any products to your shopping cart
              yet.
            </p>
            <Link
              to="/shop"
              className="mt-2 inline-flex items-center gap-2 bg-[#23A6F0] hover:opacity-90 text-white text-sm font-bold px-6 py-3 rounded transition-opacity"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Start Shopping</span>
            </Link>
          </div>
        ) : (
          /* Data Table Görünümü */
          <div className="w-full bg-white rounded-md border border-[#ECECEC] shadow-xs overflow-hidden">
            {/* Üst Bilgi Şeridi */}
            <div className="px-6 py-3.5 bg-[#23856D]/10 border-b border-[#ECECEC] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#23856D]">
                <Truck className="w-4 h-4 shrink-0" />
                <span>Free Shipping on all selected items in your cart!</span>
              </div>

              {selectedItems.length > 0 && (
                <button
                  type="button"
                  onClick={handleRemoveSelected}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-bold text-red-600 bg-white border border-red-200 hover:bg-red-50 hover:border-red-300 cursor-pointer transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Remove Selected ({selectedCount})</span>
                </button>
              )}
            </div>

            <div className="w-full overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead>
                  <tr className="bg-[#FAFAFA] border-b border-[#ECECEC] text-xs font-bold uppercase tracking-wide text-[#737373]">
                    <th className="py-4 px-5 w-14">
                      <input
                        type="checkbox"
                        aria-label="Select all items"
                        checked={allChecked}
                        onChange={handleToggleAll}
                        className="w-4 h-4 accent-[#23A6F0] cursor-pointer align-middle"
                      />
                    </th>
                    <th className="py-4 px-4">Product</th>
                    <th className="py-4 px-4 text-right">Unit Price</th>
                    <th className="py-4 px-4 text-center">Quantity</th>
                    <th className="py-4 px-4 text-right">Total</th>
                    <th className="py-4 px-5 text-center w-20">Remove</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#ECECEC]">
                  {cart.map(({ count, checked, product }) => {
                    const title = product.name || product.title || 'Product';
                    const description =
                      product.description || product.department || '';
                    const image =
                      product.images?.[0]?.url ||
                      product.image ||
                      FALLBACK_PRODUCT_IMG;
                    const unitPrice = getNumericPrice(product.price);
                    const rowTotal = unitPrice * count;

                    return (
                      <tr
                        key={product.id}
                        className={`transition-colors ${
                          checked
                            ? 'bg-white hover:bg-[#FAFAFA]'
                            : 'bg-[#FAFAFA]/70 opacity-65'
                        }`}
                      >
                        {/* Seçim Checkbox */}
                        <td className="py-5 px-5 align-middle">
                          <input
                            type="checkbox"
                            aria-label={`Select ${title}`}
                            checked={checked}
                            onChange={() =>
                              dispatch(toggleCartItem(product.id))
                            }
                            className="w-4 h-4 accent-[#23A6F0] cursor-pointer align-middle"
                          />
                        </td>

                        {/* Ürün Bilgisi */}
                        <td className="py-5 px-4 align-middle">
                          <div className="flex items-center gap-4">
                            <img
                              src={image}
                              alt={title}
                              onError={(e) => {
                                e.currentTarget.onerror = null;
                                e.currentTarget.src = FALLBACK_PRODUCT_IMG;
                              }}
                              className="w-16 h-20 object-cover rounded border border-[#ECECEC] shrink-0 bg-[#FAFAFA]"
                            />
                            <div className="flex flex-col gap-1 min-w-0">
                              <span className="text-sm font-bold text-[#252B42] line-clamp-1">
                                {title}
                              </span>
                              {description && (
                                <span className="text-xs text-[#737373] line-clamp-2 max-w-xs">
                                  {description}
                                </span>
                              )}
                              <span className="text-xs font-semibold text-[#23856D]">
                                Free Shipping
                              </span>
                            </div>
                          </div>
                        </td>

                        {/* Birim Fiyat */}
                        <td className="py-5 px-4 text-right align-middle text-sm font-semibold text-[#737373] whitespace-nowrap">
                          ${unitPrice.toFixed(2)}
                        </td>

                        {/* Adet Artır / Azalt */}
                        <td className="py-5 px-4 align-middle">
                          <div className="inline-flex items-center justify-center mx-auto border border-[#DDDDDD] rounded overflow-hidden bg-white">
                            <button
                              type="button"
                              aria-label="Decrease quantity"
                              disabled={count <= 1}
                              onClick={() =>
                                dispatch(updateCartItemCount(product.id, -1))
                              }
                              className="w-8 h-8 flex items-center justify-center text-[#252B42] hover:bg-[#F5F5F5] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-10 text-center text-sm font-bold text-[#252B42] select-none border-x border-[#ECECEC] py-1">
                              {count}
                            </span>
                            <button
                              type="button"
                              aria-label="Increase quantity"
                              onClick={() =>
                                dispatch(updateCartItemCount(product.id, 1))
                              }
                              className="w-8 h-8 flex items-center justify-center text-[#23A6F0] hover:bg-[#23A6F0]/10 cursor-pointer transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>

                        {/* Satır Toplamı */}
                        <td className="py-5 px-4 text-right align-middle text-sm font-bold text-[#23856D] whitespace-nowrap">
                          ${rowTotal.toFixed(2)}
                        </td>

                        {/* Sil Butonu */}
                        <td className="py-5 px-5 text-center align-middle">
                          <button
                            type="button"
                            aria-label={`Remove ${title}`}
                            onClick={() => dispatch(removeFromCart(product.id))}
                            className="p-2 rounded text-[#737373] hover:text-red-600 hover:bg-red-50 cursor-pointer transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>

                {/* Listenin Altında Seçili Ürünlerin Toplam Ödeme Tutarı */}
                <tfoot>
                  <tr className="bg-[#FAFAFA] border-t-2 border-[#ECECEC]">
                    <td colSpan={3} className="py-5 px-5">
                      <Link
                        to="/shop"
                        className="inline-flex items-center gap-2 text-sm font-bold text-[#23A6F0] hover:underline"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Continue Shopping</span>
                      </Link>
                    </td>
                    <td className="py-5 px-4 text-right text-sm font-bold text-[#737373] whitespace-nowrap">
                      Selected ({selectedCount}{' '}
                      {selectedCount === 1 ? 'item' : 'items'}):
                    </td>
                    <td
                      colSpan={2}
                      className="py-5 px-5 text-right whitespace-nowrap"
                    >
                      <div className="flex flex-col items-end">
                        <span className="text-xs font-semibold uppercase tracking-wide text-[#737373]">
                          Total Payment
                        </span>
                        <span className="text-xl font-bold text-[#252B42]">
                          ${totalPayment.toFixed(2)}
                        </span>
                      </div>
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}