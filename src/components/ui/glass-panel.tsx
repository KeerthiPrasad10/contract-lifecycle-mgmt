import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GlassPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  titleAction?: ReactNode;
  padding?: "none" | "sm" | "md" | "lg";
  rounded?: "lg" | "xl" | "2xl" | "3xl";
  children: ReactNode;
}

export function GlassPanel({
  title,
  titleAction,
  padding = "lg",
  rounded = "2xl",
  className,
  children,
  onClick,
  ...htmlProps
}: GlassPanelProps) {
  const paddingClasses = {
    none: "",
    sm: "p-3",
    md: "p-4",
    lg: "p-6",
  };

  const roundedClasses = {
    lg: "rounded-lg",
    xl: "rounded-xl",
    "2xl": "rounded-2xl",
    "3xl": "rounded-3xl",
  };

  return (
    <div
      className={cn(
        "glass-panel",
        paddingClasses[padding],
        roundedClasses[rounded],
        onClick && "cursor-pointer hover:bg-white/5 transition-colors",
        className
      )}
      onClick={onClick}
      {...htmlProps}
    >
      {title && (
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-white">{title}</h2>
          {titleAction}
        </div>
      )}
      {children}
    </div>
  );
}
