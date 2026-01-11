import React from "react";

export interface InlineProps {
  children: React.ReactNode;
  gap: "sm" | "md" | "lg";
  align?: "start" | "center" | "end" | "stretch";
  justify?: "start" | "center" | "end" | "between";
  wrap?: boolean;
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

const justifyMap = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
  between: "justify-between",
};

export function Inline({
  children,
  gap,
  align = "center",
  justify = "start",
  wrap = false,
}: InlineProps) {
  return (
    <div
      className={`flex flex-row ${alignMap[align]} ${justifyMap[justify]} ${wrap ? "flex-wrap" : "flex-nowrap"} ${gapMap[gap]}`}
    >
      {children}
    </div>
  );
}
