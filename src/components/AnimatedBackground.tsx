"use client";

export default function AnimatedBackground({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`animated-gradient relative ${className}`}>
      {children}
    </div>
  );
}
