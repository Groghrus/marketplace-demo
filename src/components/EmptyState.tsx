import type { ReactNode } from "react";

interface EmptyStateProps {
  icon: React.ComponentType<{ className?: string }>;
  message: string;
  action?: ReactNode;
}

export function EmptyState({ icon: Icon, message, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border bg-card py-16">
      <Icon className="mb-3 h-12 w-12 text-fg-muted" />
      <p className="text-sm text-fg-muted">{message}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
