import React from "react";

export interface StackProps {
  children: React.ReactNode;
  gap: "sm" | "md" | "lg";
  align?: "start" | "center" | "end" | "stretch";
}

const gapMap = {
  sm: "gap-[var(--gutter-sm)]",
  md: "gap-[var(--gutter-md)]",
  lg: "gap-[var(--section-y-lg)]",
};

const alignMap = {
  start: "items-start",
  center: "items-center",
  end: "items-end",
  stretch: "items-stretch",
};

export function Stack({ children, gap, align = "stretch" }: StackProps) {
  return (
    <div className={`flex flex-col ${alignMap[align]} ${gapMap[gap]}`}>
      {children}
    </div>
  );
}
