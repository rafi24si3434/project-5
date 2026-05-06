import { useState } from "react";
import { useNavigate } from "react-router-dom";
// Menggunakan Heroicons via react-icons
import { 
  HiUserAdd, 
  HiSearch, 
  HiPencilAlt, 
  HiTrash, 
  HiUsers
} from "react-icons/hi";

export default function Members() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  // Data dummy dengan sentuhan sistem Laundry
  const data = [
    { id: 1, name: "Andi Saputra", phone: "0812-3456-7890", address: "Jl. Melati No. 10", type: "Premium", status: "Aktif" },
    { id: 2, name: "Siti Aisyah", phone: "0856-7890-1234", address: "Perum. Asri Blok B2", type: "Reguler", status: "Aktif" },
    { id: 3, name: "Budi Santoso", phone: "0813-5555-6666", address: "Jl. Sudirman No. 45", type: "VIP", status: "Nonaktif" },
    { id: 4, name: "Dewi Lestari", phone: "0821-9999-8888", address: "Kos Mawar Kamar 04", type: "Reguler", status: "Aktif" },
  ];

  const filtered = data.filter((m) =>
    m.name.toLowerCase().includes(search.toLowerCase()) || 
    m.phone.includes(search)
  );

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans">
      
      {/* WRAPPER UTAMA */}
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* HEADER SECTION */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-rose-900 flex items-center gap-2">
              <HiUsers className="text-rose-600" />
              Netto <span className="font-light text-rose-500">Laundry</span>
            </h1>
            <p className="text-slate-500 text-sm italic">Manajemen Data Member Terintegrasi</p>
          </div>

          <button
            onClick={() => navigate("/members/add")}
            className="flex items-center justify-center gap-2 bg-rose-600 hover:bg-rose-700 text-white px-6 py-2.5 rounded-xl shadow-lg shadow-rose-200 transition-all active:scale-95 font-medium"
          >
            <HiUserAdd className="text-lg" />
            Member Baru
          </button>
        </div>

        {/* SEARCH & FILTER BAR */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-wrap gap-4 items-center">
          <div className="relative flex-1 min-w-[280px]">
            <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xl" />
            <input
              type="text"
              placeholder="Cari nama member atau nomor HP..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-rose-100 focus:border-rose-400 transition-all text-slate-700"
            />
          </div>
          <div className="text-slate-400 text-sm font-medium">
            Total: {filtered.length} Member
          </div>
        </div>

        {/* TABLE SECTION */}
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-rose-600 text-white">
                  <th className="px-6 py-4 font-semibold text-sm uppercase">Member</th>
                  <th className="px-6 py-4 font-semibold text-sm uppercase">Info Kontak</th>
                  <th className="px-6 py-4 font-semibold text-sm uppercase">Tipe Member</th>
                  <th className="px-6 py-4 font-semibold text-sm uppercase text-center">Status</th>
                  <th className="px-6 py-4 font-semibold text-sm uppercase text-right">Tindakan</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filtered.map((m) => (
                  <tr key={m.id} className="hover:bg-rose-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center font-bold">
                          {m.name.charAt(0)}
                        </div>
                        <span className="font-bold text-slate-700 group-hover:text-rose-700">{m.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600">
                      <div className="text-xs uppercase font-bold text-slate-400">{m.phone}</div>
                      <span className="text-sm line-clamp-1">{m.address}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-md text-xs font-medium border
                        ${m.type === "VIP" ? "bg-amber-50 text-amber-600 border-amber-200" :
                          m.type === "Premium" ? "bg-rose-50 text-rose-600 border-rose-200" :
                          "bg-slate-100 text-slate-600 border-slate-200"}
                      `}>
                        {m.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span
                        className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider
                          ${m.status === "Aktif" ? "bg-green-100 text-green-600" : "bg-slate-100 text-slate-500"}
                        `}
                      >
                        {m.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex justify-end gap-2">
                        <button className="p-2 hover:bg-rose-100 text-rose-600 rounded-lg transition-colors shadow-sm bg-white border border-rose-50">
                          <HiPencilAlt />
                        </button>
                        <button className="p-2 hover:bg-slate-100 text-slate-500 rounded-lg transition-colors shadow-sm bg-white border border-slate-100">
                          <HiTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* EMPTY STATE */}
          {filtered.length === 0 && (
            <div className="py-20 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-100 rounded-full mb-4">
                <HiSearch className="text-3xl text-slate-300" />
              </div>
              <p className="text-slate-500 font-medium">Data member tidak ditemukan</p>
              <button 
                onClick={() => setSearch("")}
                className="mt-2 text-rose-600 hover:underline text-sm"
              >
                Reset Pencarian
              </button>
            </div>
          )}
        </div>

        {/* FOOTER TIPS */}
        <div className="bg-rose-900 text-rose-100 p-4 rounded-2xl flex items-center gap-4">
          <div className="bg-rose-800 p-2 rounded-lg text-xl">🧺</div>
          <p className="text-sm">
            <b>Tips Admin:</b> Pastikan nomor WhatsApp member aktif untuk mempermudah pengiriman notifikasi saat cucian selesai.
          </p>
        </div>

      </div>
    </div>
  );
}