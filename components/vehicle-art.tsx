export function VehicleArt({
  variant,
  compact = false,
}: {
  variant: string;
  compact?: boolean;
}) {
  return (
    <div
      className={`vehicle-art art-${variant}${compact ? " compact" : ""}`}
      aria-label="Electric grand touring car illustration"
      role="img"
    >
      <div className="art-glow" />
      <div className="car-shadow" />
      <svg viewBox="0 0 900 360" className="car-svg" aria-hidden="true">
        <defs>
          <linearGradient id={`body-${variant}`} x1="0" x2="1" y1="0" y2="1">
            <stop stopColor="#f9fafb" />
            <stop offset=".44" stopColor="#aeb8bf" />
            <stop offset=".72" stopColor="#39434c" />
            <stop offset="1" stopColor="#dbe1e5" />
          </linearGradient>
          <linearGradient id={`glass-${variant}`} x1="0" x2="1">
            <stop stopColor="#17232b" />
            <stop offset="1" stopColor="#54636c" />
          </linearGradient>
        </defs>
        <ellipse
          cx="452"
          cy="302"
          rx="330"
          ry="21"
          fill="#030609"
          opacity=".55"
        />
        <path
          d="M116 246c15-39 52-61 116-72l116-77c37-25 72-37 122-38l123 4c40 1 73 16 105 51l60 59c42 14 61 31 69 59l-7 34-58 14H149l-44-13z"
          fill={`url(#body-${variant})`}
          stroke="#e7edf0"
          strokeOpacity=".63"
          strokeWidth="3"
        />
        <path
          d="m360 101 118-23c42-8 88-7 119 4l62 63-322 1z"
          fill={`url(#glass-${variant})`}
          stroke="#b9c5cb"
          strokeOpacity=".55"
          strokeWidth="3"
        />
        <path
          d="m485 80-18 66m81-64 53 64"
          stroke="#aab7be"
          strokeOpacity=".5"
          strokeWidth="3"
        />
        <path
          d="m141 211 83-18m514 3 91 21"
          stroke="#f7fbff"
          strokeWidth="6"
          strokeLinecap="round"
          opacity=".8"
        />
        <path
          d="M122 251h98m507 0h80"
          stroke="#131b20"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <circle
          cx="286"
          cy="266"
          r="49"
          fill="#0b1014"
          stroke="#7d898f"
          strokeWidth="6"
        />
        <circle cx="286" cy="266" r="24" fill="#bfc8cc" />
        <circle cx="286" cy="266" r="9" fill="#29343a" />
        <circle
          cx="680"
          cy="266"
          r="49"
          fill="#0b1014"
          stroke="#7d898f"
          strokeWidth="6"
        />
        <circle cx="680" cy="266" r="24" fill="#bfc8cc" />
        <circle cx="680" cy="266" r="9" fill="#29343a" />
        <path
          d="M152 228c68 10 104 13 147 13h330c67 0 119-8 175-27"
          fill="none"
          stroke="#dce4e8"
          strokeOpacity=".7"
          strokeWidth="3"
        />
        <path
          d="M191 219h31m484 2h23"
          stroke="#fff"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path d="M448 171h18" stroke="#cad2d6" strokeWidth="3" />
      </svg>
      <div className="art-caption">DESIGNED FOR THE LONG WAY HOME</div>
    </div>
  );
}
