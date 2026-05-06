import { useNavigate } from "react-router-dom";
import {
  AreaChart, Area, ComposedChart, Bar, Line,
  XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer,
} from "recharts";

// ─── Data Dummy Netto Laundry ──────────────────────────────
const chartData = [
  { name: "Jan", weight: 800, revenue: 16000000 },
  { name: "Feb", weight: 950, revenue: 19000000 },
  { name: "Mar", weight: 1100, revenue: 22000000 },
  { name: "Apr", weight: 1300, revenue: 26000000 },
  { name: "May", weight: 1550, revenue: 31000000 },
  { name: "Jun", weight: 1900, revenue: 38000000 },
];

const topServices = [
  { id: 1, name: "Wash & Fold", count: 350, price: "Rp 12.000/kg", pct: 90 },
  { id: 2, name: "Dry Cleaning (Suit)", count: 120, price: "Rp 75.000/pc", pct: 70 },
  { id: 3, name: "Express Wash", count: 180, price: "Rp 20.000/kg", pct: 60 },
  { id: 4, name: "Household Items", count: 60, price: "Rp 40.000/pc", pct: 40 },
];

const recentOrders = [
  { id: "#ORD-3051", customer: "Budi Santoso", details: "Wash & Fold (8kg)", status: "done", total: "Rp 96.000" },
  { id: "#ORD-3050", customer: "Dewi Anggraini", details: "Dry Clean (Dress)", status: "process", total: "Rp 85.000" },
  { id: "#ORD-3049", customer: "Agus Rahmat", details: "Wash & Iron (5kg)", status: "done", total: "Rp 110.000" },
  { id: "#ORD-3048", customer: "Citra Dewi", details: "Express Wash (10kg)", status: "cancel", total: "Rp 200.000" },
  { id: "#ORD-3047", customer: "Eko Prasetyo", details: "Wash & Fold (12kg)", status: "process", total: "Rp 144.000" },
];

// ─── Komponen Ikon (Tema Laundry) ───────────────────────────
const Icons = {
  Clock: ({ className }) => <svg className={className} width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  Package: ({ className }) => <svg className={className} width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M21 8v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8"/><path d="M7.5 8l-3-4"/><path d="M16.5 8l3-4"/><path d="M12 2l3 6H9l3-6Z"/></svg>,
  X: ({ className }) => <svg className={className} width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>,
  Trend: ({ className }) => <svg className={className} width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>,
  ClipboardPaste: ({ className }) => <svg className={className} width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/><path d="M12 11v6"/><path d="M9 14h6"/></svg>,
  Plus: ({ className }) => <svg className={className} width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  Truck: ({ className }) => <svg className={className} width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>,
};

// ─── Komponen Pendukung ──────────────────────────────────────
function CustomTooltip({ active, payload, label, prefix = "" }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 shadow-lg text-[13px]">
      <p className="text-slate-500 mb-1 text-[11px] uppercase tracking-widest font-semibold">{label}</p>
      {/* Jika ComposedChart merender 2 payload (Bar & Line), kita ambil yang pertama saja untuk tooltip */}
      <p className="text-slate-800 font-bold text-[15px]">
        {prefix}{payload[0].value.toLocaleString("id-ID")}
      </p>
    </div>
  );
}

function KpiCard({ icon: Icon, value, label, delta, iconBgClass, iconColorClass }) {
  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-200 flex items-center gap-4 transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
      <div className={`w-14 h-14 rounded-xl flex items-center justify-center shrink-0 ${iconBgClass}`}>
        <Icon className={iconColorClass} />
      </div>
      <div className="flex-1">
        <p className="text-2xl font-bold text-slate-900 leading-none">{value}</p>
        <p className="text-[13px] text-slate-500 mt-1.5 font-medium">{label}</p>
      </div>
      {delta && (
        <span className={`text-[11px] font-semibold px-2 py-1 rounded-full ${
          delta > 0 ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
        }`}>
          {delta > 0 ? "↑" : "↓"} {Math.abs(delta)}%
        </span>
      )}
    </div>
  );
}

function StatusBadge({ status }) {
  const map = {
    done: { label: "Delivered", className: "bg-emerald-50 text-emerald-600" },
    process: { label: "Processing", className: "bg-indigo-50 text-indigo-600" },
    cancel: { label: "Cancelled", className: "bg-rose-50 text-rose-600" },
  };
  const s = map[status] || map.done;
  return (
    <span className={`text-[11px] font-semibold px-3 py-1 rounded-full ${s.className}`}>
      {s.label}
    </span>
  );
}

function Card({ children, className = "" }) {
  return (
    <div className={`bg-white rounded-2xl border border-slate-200 overflow-hidden ${className}`}>
      {children}
    </div>
  );
}

function CardHeader({ title, action }) {
  return (
    <div className="flex items-center justify-between px-6 pt-5">
      <h3 className="text-[15px] font-bold text-slate-800">{title}</h3>
      {action}
    </div>
  );
}

// ─── Main Dashboard ──────────────────────────────────────────
export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* ── Page Header ── */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <img src="/img/logo2.png" alt="Netto Laundry Logo" className="h-30 w-auto" />
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                Laundry Overview
              </h1>
              <p className="text-[14px] text-slate-500 mt-1.5">
                Welcome back — here's the summary of Netto Laundry operations.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/orders/add")}
              className="flex items-center gap-2 bg-white border border-slate-200 text-slate-600 px-4 py-2.5 rounded-xl text-[13px] font-semibold transition-colors hover:border-[#C8193C] hover:text-[#C8193C]"
            >
              <Icons.ClipboardPaste className="w-4 h-4" /> New Order
            </button>
            <button
              onClick={() => navigate("/pickup/add")}
              className="flex items-center gap-2 bg-[#C8193C] text-white px-5 py-2.5 rounded-xl text-[13px] font-semibold transition-colors hover:bg-[#A10C27] shadow-sm"
            >
              <Icons.Truck className="w-4 h-4" /> Pick-up Request
            </button>
          </div>
        </div>

        {/* ── KPI Row ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          <KpiCard icon={Icons.Clock} value="1,050" label="Total Orders" delta={8} iconBgClass="bg-red-50" iconColorClass="text-[#C8193C]" />
          <KpiCard icon={Icons.Package} value="985" label="Orders Delivered" delta={12} iconBgClass="bg-emerald-50" iconColorClass="text-emerald-600" />
          <KpiCard icon={Icons.Truck} value="65" label="Delivery Issues" delta={-3} iconBgClass="bg-rose-50" iconColorClass="text-rose-600" />
          <KpiCard icon={Icons.Trend} value="Rp 130.1M" label="Total Revenue" delta={18} iconBgClass="bg-indigo-50" iconColorClass="text-indigo-600" />
        </div>

        {/* ── Charts + Top Services ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          
          {/* AREA CHART: Revenue Trends */}
          <Card className="lg:col-span-1">
            <CardHeader
              title="Revenue Trends"
              action={<span className="text-[11px] font-semibold text-[#C8193C] tracking-wider uppercase">Jan – Jun 2025</span>}
            />
            <div className="p-5 pb-4">
              <ResponsiveContainer width="100%" height={240}>
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#C8193C" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#C8193C" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 11 }} />
                  <Tooltip content={<CustomTooltip prefix="Rp " />} />
                  <Area 
                    type="monotone" 
                    dataKey="revenue" 
                    stroke="#C8193C" 
                    strokeWidth={3} 
                    fillOpacity={1} 
                    fill="url(#colorRevenue)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* COMPOSED CHART: Laundry Volume */}
          <Card className="lg:col-span-1">
            <CardHeader
              title="Laundry Volume"
              action={<span className="text-[11px] font-semibold text-slate-500 tracking-wider uppercase">Monthly (Kg)</span>}
            />
            <div className="p-5 pb-4">
              <ResponsiveContainer width="100%" height={240}>
                <ComposedChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 11 }} />
                  <Tooltip cursor={{ fill: "#f1f5f9", opacity: 0.5 }} content={<CustomTooltip />} />
                  <Bar dataKey="weight" fill="#fbc4c4" radius={[4, 4, 0, 0]} barSize={28} />
                  <Line 
                    type="monotone" 
                    dataKey="weight" 
                    stroke="#A10C27" 
                    strokeWidth={3} 
                    dot={{ r: 4, fill: "#fff", stroke: "#A10C27", strokeWidth: 2 }} 
                    activeDot={{ r: 6, fill: "#000000" }} 
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Top Services */}
          <Card className="lg:col-span-1">
            <CardHeader
              title="Top Services"
              action={<button className="text-[12.5px] font-semibold text-[#C8193C] hover:underline">View All</button>}
            />
            <div className="p-6">
              <div className="space-y-4">
                {topServices.map((p, i) => (
                  <div key={p.id} className="group">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-[11px] font-bold text-slate-400 w-4 text-center">{i + 1}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-[13px] font-semibold text-slate-900 truncate">{p.name}</p>
                        <p className="text-[11px] text-slate-500">{p.price} · {p.count} orders</p>
                      </div>
                    </div>
                    <div className="ml-7 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-1000 ease-out ${
                          i === 0 ? "bg-[#C8193C]" : i === 1 ? "bg-[#d15c71]" : "bg-[#e9acac]"
                        }`}
                        style={{ width: `${p.pct}%` }} 
                      />
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Insight Alert */}
              <div className="mt-6 bg-red-50 rounded-xl p-4 border border-red-100">
                <p className="text-[12px] font-bold text-red-900 mb-1">Laundry Insight</p>
                <p className="text-[11.5px] text-red-800 leading-relaxed">
                  Wash & Fold requests are up <strong className="text-red-600">20%</strong> this month. Optimize dryer and washing machine schedule!
                </p>
              </div>
            </div>
          </Card>

        </div>

        {/* ── Recent Orders Table ── */}
        <Card>
          <CardHeader
            title="Recent Orders"
            action={<button className="text-[12.5px] font-semibold text-[#C8193C] hover:underline">View All Orders</button>}
          />
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="px-6 py-3 text-[10.5px] font-bold text-slate-500 uppercase tracking-wider">Order ID</th>
                  <th className="px-6 py-3 text-[10.5px] font-bold text-slate-500 uppercase tracking-wider">Customer Name</th>
                  <th className="px-6 py-3 text-[10.5px] font-bold text-slate-500 uppercase tracking-wider">Order Details</th>
                  <th className="px-6 py-3 text-[10.5px] font-bold text-slate-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-[10.5px] font-bold text-slate-500 uppercase tracking-wider text-right">Total Amount</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((o) => (
                  <tr key={o.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50/80 transition-colors cursor-pointer group">
                    <td className="px-6 py-4 text-[13px] font-bold text-[#C8193C]">{o.id}</td>
                    <td className="px-6 py-4 text-[13.5px] font-semibold text-slate-900">{o.customer}</td>
                    <td className="px-6 py-4 text-[13px] text-slate-600">{o.details}</td>
                    <td className="px-6 py-4"><StatusBadge status={o.status} /></td>
                    <td className="px-6 py-4 text-[13.5px] font-bold text-slate-800 text-right">{o.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

      </div>
    </div>
  );
}