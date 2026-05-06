import { useState } from "react";
import { 
  HiDocumentReport, 
  HiTrendingUp, 
  HiCash, 
  HiShoppingBag, 
  HiDownload,
  HiFilter
} from "react-icons/hi";

export default function Reports() {
  const [period, setPeriod] = useState("Bulan Ini");

  // Data Dummy Statistik
  const stats = [
    { label: "Total Pendapatan", value: "Rp 8.450.000", icon: <HiCash />, trend: "+12.5%", color: "rose" },
    { label: "Order Selesai", value: "142", icon: <HiShoppingBag />, trend: "+8%", color: "blue" },
    { label: "Member Baru", value: "24", icon: <HiTrendingUp />, trend: "+18%", color: "emerald" },
  ];

  // Data Dummy Tabel Laporan
  const reportData = [
    { id: 1, date: "01 Mei 2026", orders: 12, revenue: "Rp 450.000", favorite: "Cuci Komplit" },
    { id: 2, date: "02 Mei 2026", orders: 15, revenue: "Rp 620.000", favorite: "Express" },
    { id: 3, date: "03 Mei 2026", orders: 10, revenue: "Rp 380.000", favorite: "Cuci Komplit" },
    { id: 4, date: "04 Mei 2026", orders: 22, revenue: "Rp 940.000", favorite: "Setrika" },
    { id: 5, date: "05 Mei 2026", orders: 18, revenue: "Rp 710.000", favorite: "Cuci Komplit" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-6 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* HEADER & EXPORT */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-2">
              <HiDocumentReport className="text-rose-600" />
              Laporan Analitik
            </h1>
            <p className="text-slate-500 text-sm mt-1">Pantau performa bisnis Netto Laundry Anda</p>
          </div>

          <div className="flex gap-3">
            <div className="relative">
              <select 
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
                className="appearance-none bg-white border border-slate-200 pl-4 pr-10 py-2.5 rounded-xl text-sm font-semibold text-slate-600 focus:outline-none focus:ring-4 focus:ring-rose-100 transition-all cursor-pointer"
              >
                <option>Hari Ini</option>
                <option>Minggu Ini</option>
                <option>Bulan Ini</option>
                <option>Tahun Ini</option>
              </select>
              <HiFilter className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div>
            
            <button className="flex items-center gap-2 bg-slate-800 hover:bg-slate-900 text-white px-5 py-2.5 rounded-xl font-medium transition-all active:scale-95 shadow-lg shadow-slate-200">
              <HiDownload />
              Export PDF
            </button>
          </div>
        </div>

        {/* STATS CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((item, idx) => (
            <div key={idx} className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 flex items-center gap-5 relative overflow-hidden group hover:shadow-md transition-all">
              <div className={`p-4 rounded-2xl bg-${item.color}-50 text-${item.color}-600 text-2xl group-hover:scale-110 transition-transform`}>
                {item.icon}
              </div>
              <div>
                <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">{item.label}</p>
                <h3 className="text-2xl font-black text-slate-800 mt-1">{item.value}</h3>
                <span className="text-emerald-500 text-xs font-bold flex items-center gap-1 mt-1">
                  {item.trend} <span className="text-slate-400 font-normal">vs bulan lalu</span>
                </span>
              </div>
              {/* Decorative Background Shape */}
              <div className={`absolute -right-4 -top-4 w-20 h-20 bg-${item.color}-50 rounded-full opacity-40 group-hover:scale-150 transition-transform`} />
            </div>
          ))}
        </div>

        {/* TABLE SECTION */}
        <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
          <div className="p-7 border-b border-slate-50 flex justify-between items-center">
            <h3 className="font-bold text-slate-800 text-lg">Ringkasan Harian</h3>
            <span className="text-xs font-bold text-rose-600 bg-rose-50 px-3 py-1 rounded-full uppercase">Mei 2026</span>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50/50">
                  <th className="px-8 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-widest">Tanggal</th>
                  <th className="px-8 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-widest">Jumlah Order</th>
                  <th className="px-8 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-widest">Layanan Terlaris</th>
                  <th className="px-8 py-4 text-right text-xs font-bold text-slate-400 uppercase tracking-widest">Total Omzet</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {reportData.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-8 py-5 text-slate-600 font-medium">{row.date}</td>
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-2">
                        <span className="w-8 h-2 bg-rose-100 rounded-full overflow-hidden">
                          <div className="bg-rose-500 h-full" style={{ width: `${(row.orders/25)*100}%` }} />
                        </span>
                        <span className="font-bold text-slate-700">{row.orders}</span>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <span className="text-xs font-semibold py-1 px-3 bg-slate-100 text-slate-600 rounded-lg">
                        {row.favorite}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-right font-black text-slate-800">
                      {row.revenue}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-rose-50/30">
                  <td colSpan="3" className="px-8 py-5 font-bold text-rose-900 text-right uppercase tracking-tighter">Total Omzet Periode Ini</td>
                  <td className="px-8 py-5 text-right font-black text-rose-600 text-xl">Rp 3.100.000</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* INSIGHT CARD */}
        <div className="bg-white p-8 rounded-[2.5rem] border border-rose-100 flex flex-col md:flex-row items-center gap-8">
          <div className="w-24 h-24 bg-rose-600 rounded-3xl rotate-12 flex items-center justify-center text-white text-4xl shadow-xl shadow-rose-200 shrink-0">
            💡
          </div>
          <div>
            <h4 className="text-xl font-bold text-slate-800">Insight Bisnis Minggu Ini</h4>
            <p className="text-slate-500 mt-2 leading-relaxed">
              Layanan <span className="font-bold text-rose-600">Cuci Komplit</span> mengalami kenaikan permintaan sebesar 20%. 
              Pertimbangkan untuk menambah stok deterjen dan pewangi di gudang untuk mengantisipasi lonjakan di akhir pekan.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}