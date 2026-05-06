import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  HiClipboardList, 
  HiSearch, 
  HiPlus, 
  HiClock, 
  HiUser,
  HiTag 
} from "react-icons/hi";

export default function Orders() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  // Data dummy khusus order laundry
  const data = [
    { id: "ORD-001", customer: "Andi Saputra", received: "05 Mei 2026", estTime: "Besok, 14:00", service: "Cuci Komplit", weight: "5 kg", status: "Diproses" },
    { id: "ORD-002", customer: "Siti Aisyah", received: "05 Mei 2026", estTime: "Hari ini, 18:00", service: "Setrika Saja", weight: "3 kg", status: "Selesai" },
    { id: "ORD-003", customer: "Budi Santoso", received: "06 Mei 2026", estTime: "Lusa, 10:00", service: "Cuci Kering", weight: "7 kg", status: "Antre" },
    { id: "ORD-004", customer: "Dewi Lestari", received: "04 Mei 2026", estTime: "Kemarin, 12:00", service: "Cuci Komplit Express", weight: "2 kg", status: "Diambil" },
  ];

  const filtered = data.filter((item) =>
    item.customer.toLowerCase().includes(search.toLowerCase()) || 
    item.id.toLowerCase().includes(search.toLowerCase())
  );

  const statusStyle = (status) => {
    switch (status) {
      case "Selesai":
        return "bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200";
      case "Diproses":
        return "bg-amber-100 text-amber-700 ring-1 ring-amber-200";
      case "Antre":
        return "bg-sky-100 text-sky-700 ring-1 ring-sky-200";
      case "Diambil":
        return "bg-purple-100 text-purple-700 ring-1 ring-purple-200";
      default:
        return "bg-slate-100 text-slate-600 ring-1 ring-slate-200";
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 font-sans">
      <div className="max-w-6xl mx-auto space-y-7">
        
        {/* HEADER SECTION */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-3xl shadow-sm border border-rose-50">
          <div className="flex items-center gap-4">
            <div className="bg-rose-600 p-3 rounded-2xl shadow-lg shadow-rose-200 text-white">
              <HiClipboardList className="text-2xl" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-800">Daftar Order Laundry</h1>
              <p className="text-slate-500 text-sm italic">Kelola antrean dan status cucian pelanggan</p>
            </div>
          </div>

          <button
            onClick={() => navigate("/orders/add")}
            className="flex items-center justify-center gap-2 bg-rose-600 hover:bg-rose-700 text-white px-6 py-3 rounded-2xl font-semibold transition-all hover:shadow-xl hover:shadow-rose-200 active:scale-95"
          >
            <HiPlus className="text-lg" />
            Buat Order Baru
          </button>
        </div>

        {/* SEARCH BAR */}
        <div className="flex justify-start">
          <div className="relative w-full md:w-[450px]">
            <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xl" />
            <input
              type="text"
              placeholder="Cari nama pelanggan atau No. Order..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-rose-100 focus:border-rose-400 transition-all shadow-sm"
            />
          </div>
        </div>

        {/* SCHEDULE TABLE */}
        <div className="bg-white rounded-[2rem] shadow-xl shadow-slate-200/60 border border-slate-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="px-6 py-5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Pelanggan & No. Order</th>
                  <th className="px-6 py-5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Estimasi Selesai</th>
                  <th className="px-6 py-5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Layanan & Berat</th>
                  <th className="px-6 py-5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-5 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">Aksi</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-50">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-rose-50/40 transition-colors group">
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 group-hover:bg-rose-100 group-hover:text-rose-600 transition-colors shrink-0">
                          <HiUser className="text-lg" />
                        </div>
                        <div>
                          <div className="text-slate-700 font-bold">{item.customer}</div>
                          <div className="flex items-center gap-1 text-slate-400 text-[11px] font-medium mt-0.5">
                            <HiTag /> {item.id}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="text-slate-700 font-medium">{item.estTime}</div>
                      <div className="flex items-center gap-1 text-slate-400 text-xs mt-0.5">
                        <HiClock /> Masuk: {item.received}
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className="text-rose-700 font-semibold text-sm px-3 py-1 bg-rose-50 rounded-lg border border-rose-100 inline-block">
                        {item.service}
                      </span>
                      <div className="text-slate-500 text-xs font-medium mt-1.5 ml-1">
                        Berat: {item.weight}
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className={`px-3 py-1.5 text-[10px] rounded-full font-bold uppercase tracking-wider ${statusStyle(item.status)}`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <div className="flex justify-end gap-3">
                        <button className="text-slate-400 hover:text-rose-600 transition-colors font-medium text-sm">Detail</button>
                        <span className="text-slate-200">|</span>
                        <button className="text-slate-400 hover:text-emerald-600 transition-colors font-medium text-sm">Update</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* EMPTY STATE */}
          {filtered.length === 0 && (
            <div className="text-center py-20 bg-white">
              <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <HiClipboardList className="text-4xl text-slate-200" />
              </div>
              <h3 className="text-slate-800 font-bold">Order tidak ditemukan</h3>
              <p className="text-slate-500 text-sm mt-1">Coba masukkan nama atau nomor order yang berbeda.</p>
            </div>
          )}
        </div>

        {/* INFO CARD */}
        <div className="bg-gradient-to-r from-rose-600 to-red-700 rounded-3xl p-6 text-white flex flex-col md:flex-row items-center justify-between shadow-lg shadow-rose-200">
          <div className="space-y-1 text-center md:text-left">
            <p className="text-rose-100 text-sm font-medium">Ringkasan Hari Ini</p>
            <h4 className="text-xl font-bold">Terdapat {data.length} cucian dalam sistem.</h4>
          </div>
          <div className="mt-4 md:mt-0 flex gap-3 sm:gap-4">
             <div className="text-center bg-white/10 px-4 py-2 rounded-2xl backdrop-blur-sm border border-white/10">
                <span className="block text-2xl font-bold text-white">1</span>
                <span className="text-[10px] uppercase font-medium tracking-wider text-rose-100">Antre</span>
             </div>
             <div className="text-center bg-white/10 px-4 py-2 rounded-2xl backdrop-blur-sm border border-white/10">
                <span className="block text-2xl font-bold text-white">1</span>
                <span className="text-[10px] uppercase font-medium tracking-wider text-rose-100">Diproses</span>
             </div>
             <div className="text-center bg-white/10 px-4 py-2 rounded-2xl backdrop-blur-sm border border-white/10">
                <span className="block text-2xl font-bold text-white">1</span>
                <span className="text-[10px] uppercase font-medium tracking-wider text-rose-100">Selesai</span>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
}