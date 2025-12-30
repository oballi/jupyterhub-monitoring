"use client";

import { ServerTable } from "@/components/dashboard/server-table";
import {
  useServers,
  useStopServer,
  useStartServer,
  useBulkStopServers,
} from "@/lib/queries";
import { Loader2, AlertCircle, Server } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  const { data: servers, isLoading, error, refetch } = useServers();
  const stopServerMutation = useStopServer();
  const startServerMutation = useStartServer();
  const bulkStopMutation = useBulkStopServers();

  const isAnyLoading =
    stopServerMutation.isPending ||
    startServerMutation.isPending ||
    bulkStopMutation.isPending;

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-primary/20 blur-xl animate-pulse" />
          <Loader2 className="h-12 w-12 animate-spin text-primary relative" />
        </div>
        <p className="text-muted-foreground animate-pulse">
          Loading servers...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10">
            <AlertCircle className="h-8 w-8 text-destructive" />
          </div>
          <h2 className="text-xl font-semibold">Connection Error</h2>
          <p className="text-muted-foreground max-w-md">
            {error instanceof Error
              ? error.message
              : "Failed to connect to JupyterHub API"}
          </p>
        </div>
        <Button onClick={() => refetch()} variant="outline">
          Try Again
        </Button>
      </div>
    );
  }

  if (!servers || servers.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
            <Server className="h-8 w-8 text-muted-foreground" />
          </div>
          <h2 className="text-xl font-semibold">No Servers Found</h2>
          <p className="text-muted-foreground max-w-md">
            There are no JupyterHub user servers available.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard
          title="Total Servers"
          value={servers.length}
          color="primary"
        />
        <StatCard
          title="Running"
          value={servers.filter((s) => s.status === "running").length}
          color="success"
        />
        <StatCard
          title="Stopped"
          value={servers.filter((s) => s.status === "stopped").length}
          color="muted"
        />
        <StatCard
          title="Pending"
          value={servers.filter((s) => s.status === "pending").length}
          color="warning"
        />
      </div>

      {/* Server Table */}
      <ServerTable
        servers={servers}
        onStopServer={(username) => stopServerMutation.mutate(username)}
        onStartServer={(username) => startServerMutation.mutate(username)}
        onBulkStop={(usernames) => bulkStopMutation.mutate(usernames)}
        isLoading={isAnyLoading}
      />
    </div>
  );
}

interface StatCardProps {
  title: string;
  value: number;
  color: "primary" | "success" | "muted" | "warning";
}

function StatCard({ title, value, color }: StatCardProps) {
  const colorClasses = {
    primary: "from-primary/20 to-primary/5 border-primary/30",
    success: "from-emerald-500/20 to-emerald-500/5 border-emerald-500/30",
    muted: "from-muted/50 to-muted/20 border-muted/30",
    warning: "from-amber-500/20 to-amber-500/5 border-amber-500/30",
  };

  const valueClasses = {
    primary: "text-primary",
    success: "text-emerald-400",
    muted: "text-muted-foreground",
    warning: "text-amber-400",
  };

  return (
    <div
      className={`rounded-xl border bg-gradient-to-br p-4 ${colorClasses[color]}`}
    >
      <p className="text-sm text-muted-foreground">{title}</p>
      <p className={`text-3xl font-bold font-mono ${valueClasses[color]}`}>
        {value}
      </p>
    </div>
  );
}

