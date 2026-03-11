"use client";

interface SparkleProps {
  className?: string;
  size?: number;
  color?: string;
}

function Sparkle({ className = "", size = 28, color = "#E8750A" }: SparkleProps) {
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
      />
    </svg>
  );
}

export default function SparkleElements() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Top right sparkle */}
      <div className="sparkle sparkle-delay-1 absolute top-[15%] right-[15%]">
        <Sparkle size={36} color="#E8750A" />
      </div>

      {/* Left sparkle */}
      <div className="sparkle sparkle-delay-2 absolute top-[35%] left-[8%]">
        <Sparkle size={24} color="#F59E0B" />
      </div>

      {/* Bottom center-right sparkle */}
      <div className="sparkle sparkle-delay-3 absolute top-[25%] right-[30%]">
        <Sparkle size={20} color="#FBBF24" />
      </div>

      {/* Additional smaller sparkles */}
      <div className="sparkle absolute top-[50%] left-[20%]">
        <Sparkle size={16} color="#FCD34D" />
      </div>

      <div className="sparkle sparkle-delay-2 absolute top-[18%] left-[35%]">
        <Sparkle size={30} color="#E8750A" />
      </div>
    </div>
  );
}
