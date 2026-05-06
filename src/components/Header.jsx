import { useState, useEffect, useRef } from "react";
import { 
  HiSearch, 
  HiBell, 
  HiCog, 
  HiOutlineUser, 
  HiOutlineLogout,
  HiOutlineAdjustments
} from "react-icons/hi";

export default function Header() {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Menutup dropdown saat user mengklik area di luar dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between px-6 h-[76px] bg-white border-b border-red-50 shadow-sm font-sans">
      
      {/* BRAND / LOGO */}
      <div className="flex items-center gap-3">
        {/* Menggunakan gambar logo sesuai request */}
        <div className="flex items-center justify-center">
          <img 
            src="/img/logo2.png" 
            alt="Netto Laundry Logo" 
            className="h-10 w-auto object-contain"
          />
        </div>
        <div className="hidden sm:block">
          <h1 className="text-xl font-bold text-slate-900 leading-tight">
            Netto<span className="text-[#C8193C] font-light">Laundry</span>
          </h1>
          <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">
            Admin Panel
          </p>
        </div>
      </div>

      {/* SEARCH BAR */}
      <form 
        className="relative w-full max-w-md hidden md:block"
        onSubmit={(e) => e.preventDefault()}
      >
        <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xl" />
        <input
          type="search"
          placeholder="Cari ID pesanan atau nama pelanggan..."
          aria-label="Search"
          className="w-full h-11 pl-12 pr-4 rounded-full border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-red-50 focus:border-[#C8193C] transition-all text-sm text-slate-700 shadow-inner"
        />
      </form>

      {/* RIGHT CONTROLS */}
      <div className="flex items-center gap-3">

        {/* NOTIFICATION */}
        <button 
          aria-label="Notifications"
          className="relative p-2.5 rounded-xl text-slate-400 hover:bg-red-50 hover:text-[#C8193C] transition-colors"
        >
          <HiBell className="text-2xl" />
          <span className="absolute top-2 right-2.5 w-2.5 h-2.5 bg-[#C8193C] border-2 border-white rounded-full animate-pulse"></span>
        </button>

        {/* SETTINGS */}
        <button 
          aria-label="Settings"
          className="p-2.5 rounded-xl text-slate-400 hover:bg-red-50 hover:text-[#C8193C] transition-colors"
        >
          <HiCog className="text-2xl" />
        </button>

        {/* BORDER PEMISAH */}
        <div className="h-8 w-px bg-slate-200 mx-2 hidden sm:block"></div>

        {/* PROFILE DROPDOWN */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            aria-expanded={isProfileOpen}
            aria-haspopup="true"
            className="flex items-center gap-3 p-1.5 pr-3 rounded-full hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all"
          >
            <div className="w-10 h-10 rounded-full bg-[#fbe7eb] text-[#C8193C] flex items-center justify-center text-sm font-bold border-2 border-white shadow-sm">
              AD
            </div>
            <div className="hidden sm:block text-left">
              <span className="block text-sm font-bold text-slate-700 leading-none mb-1">
                Admin Detail
              </span>
              <span className="block text-xs text-slate-400 font-medium leading-none">
                Manager Operasional
              </span>
            </div>
          </button>

          {/* DROPDOWN MENU */}
          {isProfileOpen && (
            <div className="absolute right-0 mt-3 w-56 bg-white border border-slate-100 rounded-2xl shadow-xl shadow-slate-200/50 py-2 z-50 transform origin-top-right transition-all">
              
              <div className="px-4 py-3 border-b border-slate-50 sm:hidden">
                <span className="block text-sm font-bold text-slate-700">Admin Detail</span>
                <span className="block text-xs text-slate-400">Manager Operasional</span>
              </div>

              <div className="p-2">
                <button className="flex items-center gap-3 w-full text-left px-3 py-2 text-sm font-medium text-slate-600 rounded-xl hover:bg-red-50 hover:text-[#C8193C] transition-colors">
                  <HiOutlineUser className="text-lg" />
                  Profil Saya
                </button>
                <button className="flex items-center gap-3 w-full text-left px-3 py-2 text-sm font-medium text-slate-600 rounded-xl hover:bg-red-50 hover:text-[#C8193C] transition-colors">
                  <HiOutlineAdjustments className="text-lg" />
                  Pengaturan
                </button>
              </div>
              
              <div className="h-px bg-slate-100 my-1 mx-2"></div>
              
              <div className="p-2">
                <button className="flex items-center gap-3 w-full text-left px-3 py-2 text-sm font-medium text-rose-600 rounded-xl hover:bg-rose-50 transition-colors">
                  <HiOutlineLogout className="text-lg" />
                  Keluar
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </header>
  );
}