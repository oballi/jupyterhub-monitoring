import { Badge } from "@/components/ui/badge";
import type { ServerStatus } from "@/types";
import { Activity, Square, Loader2, AlertCircle } from "lucide-react";

interface StatusBadgeProps {
  status: ServerStatus;
}

const statusConfig: Record<
  ServerStatus,
  {
    label: string;
    variant: "success" | "secondary" | "warning" | "error";
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  running: {
    label: "Running",
    variant: "success",
    icon: Activity,
  },
  stopped: {
    label: "Stopped",
    variant: "secondary",
    icon: Square,
  },
  pending: {
    label: "Pending",
    variant: "warning",
    icon: Loader2,
  },
  error: {
    label: "Error",
    variant: "error",
    icon: AlertCircle,
  },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <Badge variant={config.variant} className="gap-1.5">
      <Icon
        className={`h-3 w-3 ${status === "pending" ? "animate-spin" : ""} ${status === "running" ? "animate-pulse" : ""}`}
      />
      {config.label}
    </Badge>
  );
}

