import { ReactNode, ButtonHTMLAttributes } from "react";
import { motion } from "motion/react";

interface GlowButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "danger" | "success";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  glowColor?: string;
}

export function GlowButton({ 
  children, 
  variant = "primary",
  size = "md",
  fullWidth = false,
  glowColor,
  className = "",
  ...props 
}: GlowButtonProps) {
  const variants = {
    primary: {
      base: "bg-gradient-to-r from-teal-600 to-cyan-600 text-white",
      glow: glowColor || "rgba(20, 184, 166, 0.5)"
    },
    secondary: {
      base: "bg-gradient-to-r from-cyan-600 to-blue-600 text-white",
      glow: glowColor || "rgba(6, 182, 212, 0.5)"
    },
    danger: {
      base: "bg-gradient-to-r from-red-600 to-orange-600 text-white",
      glow: glowColor || "rgba(239, 68, 68, 0.5)"
    },
    success: {
      base: "bg-gradient-to-r from-teal-500 to-emerald-500 text-white",
      glow: glowColor || "rgba(20, 184, 166, 0.5)"
    }
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`
        relative overflow-hidden rounded-xl font-medium
        transition-all duration-300
        ${variants[variant].base}
        ${sizes[size]}
        ${fullWidth ? "w-full" : ""}
        ${className}
        group
      `}
      {...props}
    >
      {/* 光束边框动画 */}
      <span className="absolute inset-0 rounded-xl">
        <span 
          className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            boxShadow: `inset 0 0 0 1px ${variants[variant].glow}, 0 0 20px ${variants[variant].glow}`
          }}
        ></span>
        {/* 旋转光束 */}
        <span className="absolute -inset-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="absolute inset-0 rounded-xl animate-spin-slow"
            style={{
              background: `conic-gradient(from 0deg, transparent 0%, ${variants[variant].glow} 50%, transparent 100%)`,
              animation: "spin 3s linear infinite"
            }}
          ></span>
        </span>
      </span>
      
      {/* 内容 */}
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>

      {/* 悬停光晕 */}
      <span 
        className="absolute inset-0 -z-10 blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-300"
        style={{ background: variants[variant].glow }}
      ></span>
    </motion.button>
  );
}

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
  onClick?: () => void;
}

export function GlowCard({ children, className = "", glowColor = "rgba(59, 130, 246, 0.3)", onClick }: GlowCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
      className={`
        relative backdrop-blur-xl bg-white/40 border border-white/20 
        rounded-3xl shadow-xl overflow-hidden
        group cursor-pointer
        ${className}
      `}
    >
      {/* 光束边框 */}
      <span 
        className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          boxShadow: `inset 0 0 0 1px ${glowColor}, 0 0 30px ${glowColor}`
        }}
      ></span>
      
      {children}
    </motion.div>
  );
}
