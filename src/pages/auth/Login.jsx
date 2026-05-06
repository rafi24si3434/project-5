import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { HiOutlineMail, HiOutlineLockClosed, HiLogin, HiExclamationCircle } from "react-icons/hi";

export default function Login() {
  const navigate = useNavigate();

  const [dataForm, setDataForm] = useState({
    email: "emilys", // Default dummy data
    password: "emilyspass",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDataForm({ ...dataForm, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await axios.post(
        "https://dummyjson.com/user/login",
        { username: dataForm.email, password: dataForm.password },
        { headers: { "Content-Type": "application/json" } }
      );
      localStorage.setItem("user", JSON.stringify(response.data));
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Username atau password salah");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-sm mx-auto md:mx-0 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* ERROR MESSAGE */}
      {error && (
        <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-rose-50 border border-rose-100 text-rose-600 text-sm mb-6 animate-shake">
          <HiExclamationCircle className="text-xl shrink-0" />
          <p className="font-medium">{error}</p>
        </div>
      )}

      {/* FORM AREA */}
      <form onSubmit={handleSubmit} className="space-y-5">
        
        {/* USERNAME INPUT */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">
            Username Admin
          </label>
          <div className="relative group">
            <input
              type="text"
              name="email"
              value={dataForm.email}
              onChange={handleChange}
              required
              placeholder="Masukkan username"
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3.5 px-12 text-sm text-slate-800 outline-none transition-all focus:bg-white focus:border-rose-500 focus:ring-4 focus:ring-rose-500/5 group-hover:border-slate-300 font-medium"
            />
            <HiOutlineMail className="absolute left-4 top-1/2 -translate-y-1/2 text-xl text-slate-400 group-focus-within:text-rose-500 transition-colors" />
          </div>
        </div>

        {/* PASSWORD INPUT */}
        <div className="space-y-2">
          <div className="flex justify-between items-center ml-1">
            <label className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Kata Sandi
            </label>
            <Link to="/forgot" className="text-xs font-bold text-rose-600 hover:text-rose-700 transition-colors">
              Lupa Sandi?
            </Link>
          </div>
          <div className="relative group">
            <input
              type="password"
              name="password"
              value={dataForm.password}
              onChange={handleChange}
              required
              placeholder="••••••••"
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3.5 px-12 text-sm text-slate-800 outline-none transition-all focus:bg-white focus:border-rose-500 focus:ring-4 focus:ring-rose-500/5 group-hover:border-slate-300 font-medium"
            />
            <HiOutlineLockClosed className="absolute left-4 top-1/2 -translate-y-1/2 text-xl text-slate-400 group-focus-within:text-rose-500 transition-colors" />
          </div>
        </div>

        {/* SUBMIT BUTTON */}
        <button
          type="submit"
          disabled={loading}
          className="w-full relative flex items-center justify-center gap-3 bg-rose-600 hover:bg-rose-700 disabled:bg-rose-300 text-white font-bold py-4 rounded-2xl shadow-xl shadow-rose-200 transition-all active:scale-[0.98] overflow-hidden group"
        >
          {loading ? (
            <div className="flex items-center gap-2">
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Menautkan Akun...</span>
            </div>
          ) : (
            <>
              <HiLogin className="text-xl group-hover:translate-x-1 transition-transform" />
              <span>Masuk ke Dashboard</span>
            </>
          )}
        </button>

      </form>

      {/* FOOTER */}
      <div className="mt-8 text-center md:text-left">
        <p className="text-sm text-slate-400 font-medium">
          Mengalami kendala masuk?{" "}
          <button className="text-slate-900 font-bold hover:underline underline-offset-4">
            Bantuan CS
          </button>
        </p>
      </div>

    </div>
  );
}