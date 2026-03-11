"use client";

interface SparkleProps {
  className?: string;
  size?: number;
  color?: string;
}

function Sparkle({ className = "", size = 28, color = "#FFFFFF" }: SparkleProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
    >
      <path
        d="M12 0C12 0 12 8.5 12 12C12 12 3.5 12 0 12C0 12 8.5 12 12 12C12 12 12 20.5 12 24C12 24 12 15.5 12 12C12 12 20.5 12 24 12C24 12 15.5 12 12 12Z"
        fill={color}
        opacity="0.9"
      />
    </svg>
  );
}

export default function SparkleElements() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Top right large sparkle */}
      <div className="sparkle sparkle-delay-1 absolute top-[12%] right-[12%]">
        <Sparkle size={48} color="#FFFFFF" />
      </div>

      {/* Top left sparkle */}
      <div className="sparkle sparkle-delay-2 absolute top-[20%] left-[10%]">
        <Sparkle size={32} color="#FFFFFF" />
      </div>

      {/* Center-right sparkle */}
      <div className="sparkle sparkle-delay-3 absolute top-[45%] right-[8%]">
        <Sparkle size={40} color="#FFFFFF" />
      </div>

      {/* Bottom center sparkle */}
      <div className="sparkle absolute top-[70%] left-[12%]">
        <Sparkle size={28} color="#FFFFFF" />
      </div>

      {/* Additional top center-left sparkle */}
      <div className="sparkle sparkle-delay-2 absolute top-[15%] left-[45%]">
        <Sparkle size={36} color="#FFFFFF" />
      </div>
    </div>
  );
}
