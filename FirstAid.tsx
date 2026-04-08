import { ReactNode } from "react";

interface ShimmerCardProps {
  children: ReactNode;
  className?: string;
}

export function ShimmerCard({ children, className = "" }: ShimmerCardProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Shimmer overlay */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
      </div>
      {children}
    </div>
  );
}
