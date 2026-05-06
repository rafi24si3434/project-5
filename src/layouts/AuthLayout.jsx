import { Outlet, Link } from "react-router-dom";
import { 
  HiCheckCircle, 
  HiOutlineSparkles, 
  HiOutlineTrendingUp, 
  HiOutlineShieldCheck 
} from "react-icons/hi";

export default function AuthLayout() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row font-sans bg-white">
      
      {/* SISI KIRI: VISUAL BRANDING (Hanya muncul di Desktop) */}
      <div className="hidden md:flex md:w-1/2 bg-slate-900 relative overflow-hidden flex-col justify-between p-12 lg:p-16">
        
        {/* Dekorasi Background (Lingkaran Abstrak) */}
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-rose-600/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-5%] right-[-5%] w-[300px] h-[300px] bg-rose-500/10 rounded-full blur-[80px]"></div>

        {/* Logo & Brand Name */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 bg-rose-600 rounded-xl flex items-center justify-center shadow-lg shadow-rose-900/40">
            <span className="text-white font-black text-xl">N</span>
          </div>
          <span className="text-white text-2xl font-black tracking-tight">
            NETTO<span className="text-rose-500">LAUNDRY.</span>
          </span>
        </div>

        {/* Value Proposition (Text Tengah) */}
        <div className="relative z-10 max-w-lg">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full backdrop-blur-md mb-6">
            <HiOutlineSparkles className="text-rose-400" />
            <span className="text-xs font-bold text-rose-100 uppercase tracking-widest">Premium Admin Panel</span>
          </div>
          <h2 className="text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
            Kelola Bisnis <br/> 
            <span className="text-rose-500 italic">Tanpa Noda.</span>
          </h2>
          
          <div className="space-y-4">
            {[
              { icon: <HiOutlineTrendingUp />, text: "Pantau omzet real-time setiap cabang" },
              { icon: <HiCheckCircle />, text: "Automasi status cucian pelanggan via WhatsApp" },
              { icon: <HiOutlineShieldCheck />, text: "Keamanan data transaksi terenkripsi" }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 text-slate-300">
                <span className="text-rose-500 text-xl">{item.icon}</span>
                <p className="text-sm font-medium">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Sisi Kiri */}
        <div className="relative z-10">
          <p className="text-slate-500 text-xs font-medium">
            © 2026 Netto Laundry Group. All rights reserved.
          </p>
        </div>
      </div>

      {/* SISI KANAN: FORM AREA */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8 bg-slate-50 md:bg-white">
        <div className="w-full max-w-md">
          
          {/* Mobile Logo Only */}
          <div className="flex md:hidden items-center justify-center gap-2 mb-10">
            <div className="w-8 h-8 bg-rose-600 rounded-lg flex items-center justify-center shadow-lg">
               <span className="text-white font-bold">N</span>
            </div>
            <span className="text-xl font-bold text-slate-800">NETTO.</span>
          </div>

          {/* Wrapper Konten dari Outlet */}
          <div className="space-y-2 mb-8 text-center md:text-left">
            <h3 className="text-3xl font-black text-slate-900 tracking-tight">Selamat Datang</h3>
            <p className="text-slate-500 text-sm">Masuk ke akun Anda untuk mengelola operasional.</p>
          </div>

          {/* AREA FORM (INPUTS DLL) */}
          <div className="bg-white md:bg-transparent p-0">
             <Outlet />
          </div>

          {/* SOCIAL LOGIN */}
          <div className="mt-8">
            <div className="relative flex items-center justify-center mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-100"></div>
              </div>
              <span className="relative px-4 bg-white text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                Quick Access
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button className="flex items-center justify-center gap-2 py-3 border border-slate-200 rounded-2xl hover:bg-slate-50 transition-all font-bold text-slate-600 text-xs">
                <img src="https://www.svgrepo.com/show/475656/google.svg" className="w-4 h-4" alt="G" />
                Google
              </button>
              <button className="flex items-center justify-center gap-2 py-3 border border-slate-200 rounded-2xl hover:bg-slate-50 transition-all font-bold text-slate-600 text-xs">
                <img src="https://www.svgrepo.com/show/475661/microsoft.svg" className="w-4 h-4" alt="M" />
                Microsoft
              </button>
            </div>
          </div>

          {/* FOOTER LINK */}
          <div className="mt-10 text-center">
            <p className="text-slate-500 text-sm">
              Belum terdaftar sebagai mitra?{" "}
              <Link to="/register" className="text-rose-600 font-bold hover:text-rose-700 transition-colors">
                Hubungi Kami
              </Link>
            </p>
          </div>

        </div>
      </div>

    </div>
  );
}