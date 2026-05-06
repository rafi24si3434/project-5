import { FaChevronRight, FaPlus } from "react-icons/fa";

export default function PageHeader({
  title,
  breadcrumb = [],
  children,
  onAdd,
  addLabel,
}) {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 bg-white p-6 rounded-[2rem] border border-rose-50 shadow-sm">

      {/* Left: Title & Breadcrumb */}
      <div>
        <h1
          style={{
            fontFamily: "'Inter', sans-serif", // Menggunakan font yang lebih clean
            fontSize: "clamp(1.5rem, 3vw, 2rem)",
            fontWeight: 800,
            color: "#4c0519", // Rose 900
            lineHeight: 1.2,
            letterSpacing: "-0.03em",
            margin: 0,
          }}
        >
          {title}
        </h1>

        <div className="flex items-center flex-wrap gap-2 mt-2">
          {Array.isArray(breadcrumb) ? (
            breadcrumb.map((item, index) => {
              const isLast = index === breadcrumb.length - 1;
              return (
                <span key={index} className="flex items-center gap-2">
                  <span
                    style={{
                      fontSize: "0.75rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      fontWeight: isLast ? 700 : 500,
                      color: isLast ? "#e11d48" : "#94a3b8", // Rose 600 : Slate 400
                      cursor: isLast ? "default" : "pointer",
                      transition: "all 0.2s",
                    }}
                    onMouseEnter={e => { if (!isLast) e.currentTarget.style.color = "#e11d48"; }}
                    onMouseLeave={e => { if (!isLast) e.currentTarget.style.color = "#94a3b8"; }}
                  >
                    {item}
                  </span>
                  {!isLast && (
                    <FaChevronRight style={{ fontSize: 8, color: "#cbd5e1", marginTop: 0 }} />
                  )}
                </span>
              );
            })
          ) : (
            <span style={{ fontSize: "0.75rem", color: "#94a3b8", fontWeight: 500 }}>{breadcrumb}</span>
          )}
        </div>
      </div>

      {/* Right: Actions */}
      <div className="w-full sm:w-auto flex justify-end">
        {children ? (
          children
        ) : onAdd ? (
          <button
            onClick={onAdd}
            className="w-full sm:w-auto flex items-center justify-center gap-2 transition-all duration-300 active:scale-[0.95]"
            style={{
              background: "linear-gradient(135deg, #e11d48 0%, #be123c 100%)", // Rose Gradient
              color: "#fff",
              border: "none",
              borderRadius: 16,
              padding: "12px 24px",
              fontSize: "0.9rem",
              fontWeight: 600,
              fontFamily: "'Inter', sans-serif",
              cursor: "pointer",
              boxShadow: "0 10px 20px rgba(225, 29, 72, 0.2)",
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
            onMouseEnter={e => {
              e.currentTarget.style.boxShadow = "0 12px 24px rgba(225, 29, 72, 0.35)";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.boxShadow = "0 10px 20px rgba(225, 29, 72, 0.2)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <div className="bg-white/20 p-1 rounded-lg">
                <FaPlus style={{ fontSize: 10 }} />
            </div>
            {addLabel || "Tambah Baru"}
          </button>
        ) : null}
      </div>

    </div>
  );
}