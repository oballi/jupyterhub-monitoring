// JupyterHub API Types based on https://jupyterhub.readthedocs.io/en/stable/reference/rest-api.html

export interface JupyterHubServer {
  name: string;
  ready: boolean;
  pending: string | null;
  url: string;
  progress_url: string;
  started: string;
  last_activity: string;
  state: Record<string, unknown>;
  user_options: Record<string, unknown>;
}

export interface JupyterHubUser {
  name: string;
  admin: boolean;
  groups: string[];
  server: string | null;
  pending: string | null;
  last_activity: string;
  servers: Record<string, JupyterHubServer>;
  created: string;
  roles: string[];
}

export interface JupyterHubUsersResponse {
  items: JupyterHubUser[];
}

export type ServerStatus = "running" | "stopped" | "pending" | "error";

export interface ServerInfo {
  username: string;
  serverName: string;
  status: ServerStatus;
  url: string | null;
  startedAt: string | null;
  lastActivity: string | null;
  isAdmin: boolean;
}

export interface BulkStopRequest {
  usernames: string[];
}

export interface BulkStopResponse {
  success: string[];
  failed: Array<{ username: string; error: string }>;
}

export interface ApiError {
  message: string;
  status: number;
}

