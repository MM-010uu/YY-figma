import { ReactNode } from "react";

interface AuroraBackgroundProps {
  children: ReactNode;
  className?: string;
}

export function AuroraBackground({ children, className = "" }: AuroraBackgroundProps) {
  return (
    <div className={`relative ${className}`}>
      {/* Aurora Gradient Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50"></div>
        
        {/* Aurora blobs */}
        <div className="absolute top-0 -left-40 size-[500px] rounded-full bg-gradient-to-br from-blue-300/30 to-cyan-300/30 blur-3xl animate-aurora-1"></div>
        <div className="absolute top-20 right-0 size-[600px] rounded-full bg-gradient-to-br from-teal-300/30 to-emerald-300/30 blur-3xl animate-aurora-2"></div>
        <div className="absolute -bottom-40 left-1/3 size-[550px] rounded-full bg-gradient-to-br from-cyan-300/30 to-blue-300/30 blur-3xl animate-aurora-3"></div>
        <div className="absolute top-1/2 right-1/4 size-[450px] rounded-full bg-gradient-to-br from-indigo-300/20 to-purple-300/20 blur-3xl animate-aurora-4"></div>
      </div>
      
      {/* Content */}
      {children}
    </div>
  );
}
