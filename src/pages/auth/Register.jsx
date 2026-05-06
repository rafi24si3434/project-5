import { Link } from "react-router-dom";
import { 
  HiOutlineMail, 
  HiOutlineLockClosed, 
  HiOutlineShieldCheck, 
  HiOutlineUserAdd,
  HiBadgeCheck
} from "react-icons/hi";

export default function Register() {
  return (
    <div className="w-full max-w-sm mx-auto md:mx-0 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* BADGE */}
      <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 rounded-full mb-6 border border-emerald-100">
        <HiBadgeCheck className="text-emerald-500 text-sm" />
        <span className="text-[10px] font-black uppercase tracking-[0.1em] text-emerald-600">
          Sistem Terverifikasi
        </span>
      </div>

      {/* HEADER */}
      <div className="mb-8 text-center md:text-left">
        <h2 className="text-3xl font-black text-slate-900 leading-tight tracking-tight">
          Gabung Jadi <span className="text-rose-600 italic">Mitra.</span>
        </h2>
        <p className="mt-3 text-sm text-slate-500 leading-relaxed font-medium">
          Daftarkan cabang laundry Anda dan mulai kelola operasional secara digital hari ini.
        </p>
      </div>

      {/* FORM */}
      <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>

        {/* EMAIL INPUT */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">
            Alamat Email Bisnis
          </label>
          <div className="relative group">
            <input
              type="email"
              required
              placeholder="nama@laundry.com"
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3.5 px-12 text-sm text-slate-800 outline-none transition-all focus:bg-white focus:border-rose-500 focus:ring-4 focus:ring-rose-500/5 group-hover:border-slate-300 font-medium"
            />
            <HiOutlineMail className="absolute left-4 top-1/2 -translate-y-1/2 text-xl text-slate-400 group-focus-within:text-rose-500 transition-colors" />
          </div>
        </div>

        {/* PASSWORD INPUT */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">
            Buat Kata Sandi
          </label>
          <div className="relative group">
            <input
              type="password"
              required
              placeholder="••••••••"
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3.5 px-12 text-sm text-slate-800 outline-none transition-all focus:bg-white focus:border-rose-500 focus:ring-4 focus:ring-rose-500/5 group-hover:border-slate-300 font-medium"
            />
            <HiOutlineLockClosed className="absolute left-4 top-1/2 -translate-y-1/2 text-xl text-slate-400 group-focus-within:text-rose-500 transition-colors" />
          </div>
        </div>

        {/* CONFIRM PASSWORD */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">
            Konfirmasi Sandi
          </label>
          <div className="relative group">
            <input
              type="password"
              required
              placeholder="••••••••"
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3.5 px-12 text-sm text-slate-800 outline-none transition-all focus:bg-white focus:border-rose-500 focus:ring-4 focus:ring-rose-500/5 group-hover:border-slate-300 font-medium"
            />
            <HiOutlineShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-xl text-slate-400 group-focus-within:text-rose-500 transition-colors" />
          </div>
        </div>

        {/* SUBMIT BUTTON */}
        <div className="pt-2">
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-3 bg-rose-600 hover:bg-rose-700 text-white font-bold py-4 rounded-2xl shadow-xl shadow-rose-200 transition-all active:scale-[0.98] group"
          >
            <HiOutlineUserAdd className="text-xl group-hover:scale-110 transition-transform" />
            Daftar Sekarang
          </button>
        </div>
      </form>

      {/* FOOTER */}
      <div className="mt-8 text-center md:text-left">
        <p className="text-sm text-slate-500 font-medium">
          Sudah memiliki akses?{" "}
          <Link 
            to="/login" 
            className="text-rose-600 font-bold hover:underline underline-offset-4 decoration-2"
          >
            Masuk di sini
          </Link>
        </p>
      </div>

    </div>
  );
}