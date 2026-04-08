import { ReactNode } from "react";
import { X } from "lucide-react";
import { GlowCard } from "./GlowButton";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  title?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

export function Modal({ isOpen, onClose, children, title, size = "md" }: ModalProps) {
  if (!isOpen) return null;

  const sizeClasses = {
    sm: "max-w-md",
    md: "max-w-2xl",
    lg: "max-w-4xl",
    xl: "max-w-6xl",
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className={`relative w-full ${sizeClasses[size]} max-h-[90vh] overflow-auto`}>
        <GlowCard className="backdrop-blur-xl bg-white/95 border border-white/20 p-6" glowColor="rgba(20, 184, 166, 0.3)">
          {/* Header */}
          {title && (
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
              <button
                onClick={onClose}
                className="size-10 flex items-center justify-center rounded-xl hover:bg-gray-100 transition-colors"
              >
                <X className="size-6 text-gray-600" />
              </button>
            </div>
          )}

          {/* Content */}
          <div>{children}</div>
        </GlowCard>
      </div>
    </div>
  );
}
