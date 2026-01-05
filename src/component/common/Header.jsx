import React, { useState, useEffect } from "react";
import "../../App.css";
import { FiMenu, FiSearch, FiUser, FiShoppingBag, FiHeart, FiChevronDown, FiLogOut, FiPackage } from "react-icons/fi";
import { RxCross2 } from "react-icons/rx";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useLikes } from "../../context/LikesContext";
import { useAuth } from "../../context/AuthContext";
import { useActivity } from "../../context/ActivityContext";
import Login from "../../pages/login/Login";

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const { cart } = useCart();
  const { likes } = useLikes();
  const { user, logout } = useAuth();
  const { addActivity } = useActivity();

  const { pathname } = useLocation();

  const handleClick = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    setIsOpen(false);
    setSearchOpen(false);
    setShopOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearch = (e) => {
    if (e) e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery("");
      setIsOpen(false);
    }
  };

  const handleLogout = () => {
    addActivity({
      type: "LOGOUT",
      email: user.email,
      name: user.name,
      status: "success",
      action: "User logged out",
    });
    logout();
    navigate('/');
  };

  const menuItems = [
    { name: "Home", path: '/' },
    { name: "Shop", path: '/shop', hasDropdown: true },
    { name: "Product", path: '/shop' },
    { name: "Blog", path: '/blog' },
  ];

  if (user?.role === 'seller') {
    menuItems.push({ name: "Seller Dashboard", path: '/seller' });
  } else if (user?.role === 'admin') {
    menuItems.push({ name: "Admin Panel", path: '/admin-panel' });
  } else {
    menuItems.push({ name: "Seller", path: '/seller' });
  }

  return (
    <>
      {/* Animated Background Overlay for Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-stone-900/40 backdrop-blur-sm z-40 md:hidden"
          />
        )}
      </AnimatePresence>

      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-stone-900/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl"
            >
              <form onSubmit={handleSearch} className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for products, categories..."
                  className="w-full px-8 py-6 bg-white/95 backdrop-blur-sm rounded-none text-lg border-2 border-stone-200 focus:outline-none focus:border-amber-700 shadow-2xl"
                  autoFocus
                />
                <button 
                  type="submit"
                  className="absolute left-6 top-1/2 -translate-y-1/2 text-stone-600 hover:text-amber-800 transition-colors"
                >
                  <FiSearch className="text-xl" />
                </button>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="absolute right-6 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-900"
                >
                  <RxCross2 size={24} />
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <header
        className={`fixed w-full top-0 left-0 z-50 transition-all duration-500 ${
          scrolled 
            ? "bg-white/95 backdrop-blur-sm shadow-xl py-2" 
            : "bg-transparent py-4"
        }`}
      >
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between">
            {/* Mobile Actions */}
            <div className="flex md:hidden items-center gap-2">
              <motion.button
                onClick={() => setSearchOpen(true)}
                className="w-12 h-12 rounded-none bg-stone-50 flex items-center justify-center shadow-sm border border-stone-100"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FiSearch className="text-stone-800 text-xl" />
              </motion.button>
              
              <motion.button
                onClick={handleClick}
                className="w-12 h-12 rounded-none bg-stone-50 flex items-center justify-center shadow-sm border border-stone-100"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <AnimatePresence mode="wait">
                  {isOpen ? (
                    <motion.div key="close" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      <RxCross2 className="text-stone-800 text-xl" />
                    </motion.div>
                  ) : (
                    <motion.div key="menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      <FiMenu className="text-stone-800 text-xl" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>

            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <Link 
                to="/" 
                className="font-bold libertinus-mono-regular text-2xl lg:text-3xl bg-gradient-to-r from-stone-900 via-stone-800 to-amber-900 bg-clip-text text-transparent hover:from-stone-700 transition-all duration-300"
              >
                NatureNest
              </Link>
              {!scrolled && (
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-[9px] text-stone-400 uppercase tracking-[0.4em] mt-1 font-bold"
                >
                  Timeless Craftsmanship
                </motion.p>
              )}
            </motion.div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-12">
              {menuItems.map((item) => (
                <div
                  key={item.name}
                  className="relative group"
                  onMouseEnter={() => item.hasDropdown && setShopOpen(true)}
                  onMouseLeave={() => item.hasDropdown && setShopOpen(false)}
                >
                  <Link
                    to={item.path}
                    className="flex items-center text-stone-900/70 hover:text-stone-900 font-bold text-[10px] uppercase tracking-[0.25em] transition-all duration-300"
                  >
                    {item.name}
                    {item.hasDropdown && (
                      <motion.span
                        animate={{ rotate: shopOpen ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="ml-2 text-stone-300"
                      >
                        <FiChevronDown />
                      </motion.span>
                    )}
                  </Link>
                  
                  {/* Shop Mega Menu */}
                  {item.hasDropdown && shopOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute left-1/2 -translate-x-1/2 top-full mt-6 w-screen max-w-5xl bg-white shadow-2xl border border-stone-100 overflow-hidden rounded-none"
                    >
                      <div className="p-10 grid grid-cols-4 gap-10">
                        {/* Column 1 */}
                        <div>
                          <h4 className="text-[11px] font-bold mb-6 text-stone-900 tracking-[0.2em] uppercase border-b border-stone-100 pb-3">
                            Shop Style
                          </h4>
                          <ul className="space-y-4">
                            {["Classic", "Modern", "Minimalist", "Rustic"].map((text) => (
                              <motion.li
                                key={text}
                                whileHover={{ x: 3 }}
                                className="text-stone-500 hover:text-amber-800 cursor-pointer transition-all text-[10px] uppercase tracking-widest font-semibold"
                              >
                                {text}
                              </motion.li>
                            ))}
                          </ul>
                        </div>

                        {/* Column 2 */}
                        <div>
                          <h4 className="text-[11px] font-bold mb-6 text-stone-900 tracking-[0.2em] uppercase border-b border-stone-100 pb-3">
                            Materials
                          </h4>
                          <ul className="space-y-4">
                            {["Solid Walnut", "Oak Wood", "Premium Leather", "Teak Wood"].map((text) => (
                              <motion.li
                                key={text}
                                whileHover={{ x: 3 }}
                                className="text-stone-500 hover:text-amber-800 cursor-pointer transition-all text-[10px] uppercase tracking-widest font-semibold"
                              >
                                {text}
                              </motion.li>
                            ))}
                          </ul>
                        </div>

                        {/* Column 3 */}
                        <div>
                          <h4 className="text-[11px] font-bold mb-6 text-stone-900 tracking-[0.2em] uppercase border-b border-stone-100 pb-3">
                            Living Spaces
                          </h4>
                          <ul className="space-y-4">
                            {["Living Room", "Dining Area", "Workspace", "Bedroom"].map((text) => (
                              <motion.li
                                key={text}
                                whileHover={{ x: 3 }}
                                className="text-stone-500 hover:text-amber-800 cursor-pointer transition-all text-[10px] uppercase tracking-widest font-semibold"
                              >
                                {text}
                              </motion.li>
                            ))}
                          </ul>
                        </div>

                        {/* Column 4 - Featured Image/CTA */}
                        <div className="bg-stone-50 p-6 flex flex-col justify-center items-center text-center">
                          <p className="text-[10px] uppercase tracking-[0.3em] text-stone-400 mb-2 font-bold">New Arrival</p>
                          <h5 className="font-serif text-lg text-stone-900 mb-4 italic">The Artisan Collection</h5>
                          <motion.button
                            onClick={() => navigate('/shop')}
                            className="text-[9px] uppercase tracking-[0.3em] font-bold border-b border-stone-900 pb-1 hover:text-amber-800 hover:border-amber-800 transition-all"
                          >
                            Explore
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              ))}
            </nav>

            {/* Right Side Icons */}
            <div className="flex items-center gap-8">
              <motion.button
                onClick={() => setSearchOpen(true)}
                className="hidden md:flex items-center justify-center"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <FiSearch className="text-stone-800 text-lg" />
              </motion.button>

              <div className="relative group hidden md:block">
                <motion.button
                  onClick={() => user ? null : setLoginOpen(true)}
                  className="flex items-center justify-center"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <FiUser className="text-stone-800 text-lg" />
                </motion.button>
                
                {user && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-4 w-60 bg-white shadow-2xl border border-stone-100 p-6 z-50 hidden group-hover:block rounded-none"
                  >
                    <div className="mb-6 pb-4 border-b border-stone-50 text-center">
                      <p className="font-bold text-stone-900 uppercase text-[10px] tracking-widest mb-1">{user.name}</p>
                      <p className="text-[9px] text-stone-400 uppercase tracking-widest">{user.email}</p>
                    </div>
                    
                    <div className="space-y-4">
                      <Link
                        to="/orders"
                        className="flex items-center gap-3 text-stone-600 hover:text-stone-900 transition-all"
                      >
                        <FiPackage size={14} />
                        <span className="text-[9px] font-bold uppercase tracking-widest">My Orders</span>
                      </Link>
                      
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 text-red-800/70 hover:text-red-800 transition-all"
                      >
                        <FiLogOut size={14} />
                        <span className="text-[9px] font-bold uppercase tracking-widest">Logout</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>

              <motion.button
                onClick={() => navigate('/likes')}
                className="relative hidden md:flex items-center justify-center"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <FiHeart className="text-stone-800 text-lg" />
                {likes.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-amber-700 text-white text-[8px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                    {likes.length}
                  </span>
                )}
              </motion.button>

              <motion.button
                onClick={() => navigate('/cart')}
                className="relative flex items-center justify-center"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <FiShoppingBag className="text-stone-800 text-lg" />
                {cart.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-stone-900 text-white text-[8px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                    {cart.length}
                  </span>
                )}
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 200 }}
              className="fixed top-0 left-0 w-full h-full bg-white z-50 p-10 md:hidden"
            >
              <div className="flex items-center justify-between mb-16">
                <div className="font-bold libertinus-mono-regular text-2xl text-stone-900">
                  NatureNest
                </div>
                <button onClick={() => setIsOpen(false)}>
                  <RxCross2 className="text-stone-900 text-2xl" />
                </button>
              </div>

              <nav className="space-y-8 text-center">
                {menuItems.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      to={item.path}
                      className="text-xl font-bold uppercase tracking-[0.2em] text-stone-900 block"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                ))}
                
                <div className="pt-12 mt-12 border-t border-stone-100 flex flex-col items-center gap-8">
                  {user ? (
                    <>
                      <div className="text-center">
                        <p className="font-bold text-stone-900 text-sm tracking-widest uppercase">{user.name}</p>
                        <p className="text-xs text-stone-400 mt-1">{user.email}</p>
                      </div>
                      <Link to="/orders" className="text-xs font-bold uppercase tracking-widest text-stone-600" onClick={() => setIsOpen(false)}>My Orders</Link>
                      <button onClick={() => { handleLogout(); setIsOpen(false); }} className="text-xs font-bold uppercase tracking-widest text-red-800">Logout</button>
                    </>
                  ) : (
                    <button
                      onClick={() => { setLoginOpen(true); setIsOpen(false); }}
                      className="w-full py-5 bg-stone-900 text-white text-[10px] font-bold uppercase tracking-[0.3em]"
                    >
                      Login / Register
                    </button>
                  )}
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <Login isOpen={loginOpen} onClose={() => setLoginOpen(false)} />
    </>
  );
}

export default Header;