import React from "react";

export interface PageHeaderProps {
  title: string;
  subtitle?: string;
  primaryActions?: React.ReactNode;
  secondaryActions?: React.ReactNode;
}

export function PageHeader({
  title,
  subtitle,
  primaryActions,
  secondaryActions,
}: PageHeaderProps) {
  return (
    <header className="border-b border-[var(--border-default)] pb-[var(--block-y-md)] mb-[var(--block-y-md)]">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-[var(--block-y-sm)]">
            {title}
          </h1>
          {subtitle && (
            <p className="text-base text-[var(--text-secondary)]">{subtitle}</p>
          )}
        </div>
        {(primaryActions || secondaryActions) && (
          <div className="flex items-center gap-[var(--gutter-sm)] ml-[var(--gutter-md)]">
            {secondaryActions && (
              <div className="flex items-center gap-[var(--gutter-sm)]">{secondaryActions}</div>
            )}
            {primaryActions && (
              <div className="flex items-center gap-[var(--gutter-sm)]">{primaryActions}</div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
