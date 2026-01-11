import React from "react";

export interface CardProps {
  title?: string;
  description?: string;
  actions?: React.ReactNode;
  children?: React.ReactNode;
}

export function Card({ title, description, actions, children }: CardProps) {
  const hasHeader = title || description || actions;

  return (
    <section className="bg-[var(--surface-alt)] border border-[var(--border-default)] rounded-[var(--radius-md)] p-[var(--block-y-md)]">
      {hasHeader && (
        <div className="flex items-start justify-between mb-[var(--block-y-sm)]">
          <div className="flex-1">
            {title && (
              <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-[var(--block-y-sm)]">
                {title}
              </h3>
            )}
            {description && (
              <p className="text-sm text-[var(--text-secondary)]">{description}</p>
            )}
          </div>
          {actions && (
            <div className="ml-[var(--gutter-md)]">{actions}</div>
          )}
        </div>
      )}
      {children && <div>{children}</div>}
    </section>
  );
}

