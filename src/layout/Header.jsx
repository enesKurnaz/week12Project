import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { LogOut } from 'lucide-react'; // mevcut lucide-react import listesine ekle
import GravatarAvatar from '../components/GravatarAvatar';
import { logoutUser } from '../store/actions/clientActions';
import { Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  ChevronDown,
  User,
  Search,
  ShoppingCart,
  Heart,
  Menu,
  X,
} from 'lucide-react';
import { getCategoryPath } from '../utils/categoryUrl';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isShopOpen, setIsShopOpen] = useState(false);

  const categories = useSelector((state) => state.global?.categories || []);
  const womenCategories = categories.filter((cat) => cat.gender === 'k');
  const menCategories = categories.filter((cat) => cat.gender === 'e');
  const dispatch = useDispatch();
const user = useSelector((state) => state.client?.user || {});
const isLoggedIn = Boolean(user?.email);

  const closeAllMenus = () => {
    setIsShopOpen(false);
    setIsMenuOpen(false);
  };

  return (
    <header className="w-full flex flex-col bg-white relative z-40">
      {/* Desktop Top Dark Bar */}
      <div className="hidden lg:flex w-full bg-[#252B42] text-white text-xs font-bold px-8 py-3 justify-between items-center">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5" />
            <span>(225) 555-0118</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5" />
            <span>michelle.rivera@example.com</span>
          </div>
        </div>

        <p>Follow Us and get a chance to win 80% off</p>

        <div className="flex items-center gap-3">
          <span>Follow Us :</span>
          <a href="#" aria-label="Instagram" className="hover:opacity-80">
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
              <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 2A3.75 3.75 0 0 0 4 7.75v8.5A3.75 3.75 0 0 0 7.75 20h8.5A3.75 3.75 0 0 0 20 16.25v-8.5A3.75 3.75 0 0 0 16.25 4h-8.5Zm4.25 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.25-2.75a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z" />
            </svg>
          </a>
          <a href="#" aria-label="YouTube" className="hover:opacity-80">
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
              <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
            </svg>
          </a>
          <a href="#" aria-label="Facebook" className="hover:opacity-80">
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
              <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
            </svg>
          </a>
          <a href="#" aria-label="Twitter" className="hover:opacity-80">
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
              <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 0 0 1.88-2.38 8.59 8.59 0 0 1-2.72 1.04 4.28 4.28 0 0 0-7.29 3.9A12.14 12.14 0 0 1 3.05 4.9a4.28 4.28 0 0 0 1.32 5.71 4.24 4.24 0 0 1-1.94-.54v.05a4.28 4.28 0 0 0 3.43 4.2 4.3 4.3 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.97A8.58 8.58 0 0 1 2 19.54a12.1 12.1 0 0 0 6.56 1.92c7.88 0 12.2-6.53 12.2-12.2 0-.19 0-.37-.01-.56A8.72 8.72 0 0 0 22.46 6Z" />
            </svg>
          </a>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="w-full px-6 lg:px-8 py-5 flex flex-wrap lg:flex-nowrap items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          to="/"
          onClick={closeAllMenus}
          className="text-2xl font-bold text-[#252B42]"
        >
          Bandage
        </Link>

        {/* Mobile Right Controls */}
        <div className="flex lg:hidden items-center gap-5 text-[#252B42]">
          <Search className="w-5 h-5 cursor-pointer" />
          <ShoppingCart className="w-5 h-5 cursor-pointer" />
          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="cursor-pointer"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Single Menu */}
        <nav
          className={`${
            isMenuOpen ? 'flex' : 'hidden'
          } w-full flex-col items-center gap-6 py-8 text-2xl font-normal text-[#737373] lg:flex lg:w-auto lg:flex-row lg:py-0 lg:text-sm lg:font-bold`}
        >
          <Link to="/" onClick={closeAllMenus} className="hover:text-[#252B42]">
            Home
          </Link>

          {/* Shop + Kadın / Erkek Dropdown */}
          <div
            className="relative flex flex-col items-center lg:items-start"
            onMouseEnter={() => setIsShopOpen(true)}
            onMouseLeave={() => setIsShopOpen(false)}
          >
            <div className="flex items-center gap-1">
              <Link
                to="/shop"
                onClick={closeAllMenus}
                className="lg:text-[#252B42] hover:opacity-80"
              >
                Shop
              </Link>
              <button
                type="button"
                aria-label="Toggle categories menu"
                onClick={() => setIsShopOpen((prev) => !prev)}
                className="p-1 text-[#252B42] cursor-pointer"
              >
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    isShopOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            {isShopOpen && categories.length > 0 && (
              <div className="mt-3 lg:mt-0 lg:absolute lg:left-0 lg:top-full lg:pt-3 z-50">
                <div className="bg-white shadow-lg border border-[#ECECEC] px-8 py-6 flex flex-row gap-14 text-left">
                  {/* Kadın Sütunu */}
                  <div className="flex flex-col gap-3 min-w-[110px]">
                    <span className="text-sm font-bold text-[#252B42] mb-1">
                      Kadın
                    </span>
                    {womenCategories.map((cat) => (
                      <Link
                        key={cat.id}
                        to={getCategoryPath(cat)}
                        onClick={closeAllMenus}
                        className="text-sm font-bold text-[#737373] hover:text-[#252B42] transition-colors"
                      >
                        {cat.title}
                      </Link>
                    ))}
                  </div>

                  {/* Erkek Sütunu */}
                  <div className="flex flex-col gap-3 min-w-[110px]">
                    <span className="text-sm font-bold text-[#252B42] mb-1">
                      Erkek
                    </span>
                    {menCategories.map((cat) => (
                      <Link
                        key={cat.id}
                        to={getCategoryPath(cat)}
                        onClick={closeAllMenus}
                        className="text-sm font-bold text-[#737373] hover:text-[#252B42] transition-colors"
                      >
                        {cat.title}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link to="/about" onClick={closeAllMenus} className="hover:text-[#252B42]">
            About
          </Link>
          <Link to="/blog" onClick={closeAllMenus} className="hover:text-[#252B42]">
            Blog
          </Link>
          <Link to="/contact" onClick={closeAllMenus} className="hover:text-[#252B42]">
            Contact
          </Link>
          <Link to="/team" onClick={closeAllMenus} className="hover:text-[#252B42]">
            Team
          </Link>
          <Link to="/pages" onClick={closeAllMenus} className="hover:text-[#252B42]">
            Pages
          </Link>
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden lg:flex items-center gap-6 text-[#23A6F0] text-sm font-bold">
          {isLoggedIn ? (
  <div className="flex items-center gap-2.5 text-[#252B42]">
    <GravatarAvatar email={user.email} name={user.name} size={30} />
    <span className="max-w-[140px] truncate text-sm font-bold">
      {user.name || user.email}
    </span>
    <button
      type="button"
      title="Logout"
      aria-label="Logout"
      onClick={() => dispatch(logoutUser())}
      className="p-1 text-[#737373] hover:text-red-600 cursor-pointer transition-colors"
    >
      <LogOut className="w-4 h-4" />
    </button>
  </div>
) : (
  <div className="flex items-center gap-1.5">
    <User className="w-4 h-4" />
    <Link to="/login" className="hover:opacity-80">
      Login
    </Link>
    <span>/</span>
    <Link to="/signup" className="hover:opacity-80">
      Register
    </Link>
  </div>
)}
          <button type="button" aria-label="Search" className="cursor-pointer hover:opacity-80">
            <Search className="w-4 h-4" />
          </button>
          <button type="button" aria-label="Cart" className="flex items-center gap-1 cursor-pointer hover:opacity-80">
            <ShoppingCart className="w-4 h-4" />
            <span className="text-xs font-normal">1</span>
          </button>
          <button type="button" aria-label="Favorites" className="flex items-center gap-1 cursor-pointer hover:opacity-80">
            <Heart className="w-4 h-4" />
            <span className="text-xs font-normal">1</span>
          </button>
        </div>
      </div>
    </header>
  );
}