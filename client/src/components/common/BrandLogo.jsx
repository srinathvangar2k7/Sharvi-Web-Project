export default function BrandLogo({ dark = false, logoUrl = "", className = "" }) {
  if (logoUrl) {
    return (
      <div className={`inline-flex items-center gap-3 ${className}`}>
        <img
          src={logoUrl}
          alt="Sharvi Digital Solutions"
          className="h-10 w-auto object-contain"
        />
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="40"
        height="40"
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="44"
          height="44"
          rx="11"
          fill={dark ? "#FFFFFF" : "#082B55"}
        />
        <path
          d="M13 28.5L20.5 21L25 25.5L32.5 16.5"
          stroke="#FF5A24"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M27.5 16.5H32.5V21.5"
          stroke="#FF5A24"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          cx="13"
          cy="16.5"
          r="2.5"
          fill={dark ? "#082B55" : "#FFFFFF"}
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-lg font-extrabold tracking-tight ${
            dark ? "text-white" : "text-[#082B55]"
          }`}
        >
          SHARVI
        </span>
        <span
          className={`mt-0.5 text-[10px] font-bold uppercase tracking-[0.18em] ${
            dark ? "text-[#FF5A24]" : "text-[#FF5A24]"
          }`}
        >
          Digital Solutions
        </span>
      </div>
    </div>
  );
}
