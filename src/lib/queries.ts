"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { ServerInfo, BulkStopResponse } from "@/types";
import { toast } from "@/hooks/use-toast";

async function fetchServers(): Promise<ServerInfo[]> {
  const response = await fetch("/api/jupyterhub/users");
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to fetch servers");
  }
  return response.json();
}

async function stopServer(username: string): Promise<void> {
  const response = await fetch(`/api/jupyterhub/users/${username}/server`, {
    method: "DELETE",
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to stop server");
  }
}

async function startServer(username: string): Promise<void> {
  const response = await fetch(`/api/jupyterhub/users/${username}/server`, {
    method: "POST",
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to start server");
  }
}

async function bulkStopServers(usernames: string[]): Promise<BulkStopResponse> {
  const response = await fetch("/api/jupyterhub/users/bulk-stop", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ usernames }),
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to stop servers");
  }
  return response.json();
}

export function useServers() {
  return useQuery({
    queryKey: ["servers"],
    queryFn: fetchServers,
  });
}

export function useStopServer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: stopServer,
    onSuccess: (_, username) => {
      toast({
        title: "Server stopped",
        description: `Successfully stopped server for ${username}`,
      });
      queryClient.invalidateQueries({ queryKey: ["servers"] });
    },
    onError: (error: Error, username) => {
      toast({
        title: "Failed to stop server",
        description: `Error stopping server for ${username}: ${error.message}`,
        variant: "destructive",
      });
    },
  });
}

export function useStartServer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: startServer,
    onSuccess: (_, username) => {
      toast({
        title: "Server starting",
        description: `Starting server for ${username}`,
      });
      queryClient.invalidateQueries({ queryKey: ["servers"] });
    },
    onError: (error: Error, username) => {
      toast({
        title: "Failed to start server",
        description: `Error starting server for ${username}: ${error.message}`,
        variant: "destructive",
      });
    },
  });
}

export function useBulkStopServers() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: bulkStopServers,
    onSuccess: (result) => {
      if (result.success.length > 0) {
        toast({
          title: "Servers stopped",
          description: `Successfully stopped ${result.success.length} server(s)`,
        });
      }
      if (result.failed.length > 0) {
        toast({
          title: "Some servers failed to stop",
          description: `${result.failed.length} server(s) could not be stopped`,
          variant: "destructive",
        });
      }
      queryClient.invalidateQueries({ queryKey: ["servers"] });
    },
    onError: (error: Error) => {
      toast({
        title: "Bulk stop failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}

