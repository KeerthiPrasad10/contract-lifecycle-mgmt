import {
  AlertCircle,
  AlertTriangle,
  CheckCircle,
  Circle,
  Info,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type StatusVariant =
  | "success"
  | "error"
  | "warning"
  | "info"
  | "neutral"
  | "default";

interface StatusBadgeProps {
  variant: StatusVariant;
  icon?: LucideIcon | boolean;
  size?: "sm" | "md";
  uppercase?: boolean;
  children: ReactNode;
  className?: string;
}

const DEFAULT_ICONS: Record<StatusVariant, LucideIcon> = {
  success: CheckCircle,
  error: AlertCircle,
  warning: AlertTriangle,
  info: Info,
  neutral: Circle,
  default: Circle,
};

const VARIANT_STYLES = {
  success: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  error: "bg-rose-500/10 text-rose-400 border-rose-500/20",
  warning: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  info: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
  neutral: "bg-white/5 text-white/70 border-white/10",
  default: "bg-gray-500/10 text-gray-400 border-gray-500/20",
};

export function StatusBadge({
  variant,
  icon,
  size = "md",
  uppercase = true,
  children,
  className,
}: StatusBadgeProps) {
  const sizeClasses =
    size === "sm" ? "px-2 py-1 text-xs" : "px-3 py-1.5 text-xs";

  const Icon =
    typeof icon === "boolean" && icon
      ? DEFAULT_ICONS[variant]
      : typeof icon === "function"
        ? icon
        : null;

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-lg border whitespace-nowrap",
        VARIANT_STYLES[variant],
        sizeClasses,
        className
      )}
    >
      {Icon && <Icon className="w-4 h-4" />}
      <span className={cn("font-medium", uppercase && "uppercase")}>
        {children}
      </span>
    </div>
  );
}
