import type {
  JupyterHubUser,
  ServerInfo,
  ServerStatus,
  BulkStopResponse,
} from "@/types";

const JUPYTERHUB_URL = process.env.JUPYTERHUB_URL || "";
const JUPYTERHUB_API_TOKEN = process.env.JUPYTERHUB_API_TOKEN || "";

class JupyterHubApiError extends Error {
  constructor(
    message: string,
    public status: number
  ) {
    super(message);
    this.name = "JupyterHubApiError";
  }
}

async function fetchFromJupyterHub<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${JUPYTERHUB_URL}/hub/api${endpoint}`;

  const response = await fetch(url, {
    ...options,
    headers: {
      Authorization: `token ${JUPYTERHUB_API_TOKEN}`,
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new JupyterHubApiError(
      errorText || `HTTP ${response.status}`,
      response.status
    );
  }

  if (response.status === 204) {
    return {} as T;
  }

  return response.json();
}

function getServerStatus(user: JupyterHubUser): ServerStatus {
  if (user.pending) {
    return "pending";
  }

  const defaultServer = user.servers[""];
  if (defaultServer) {
    if (defaultServer.pending) {
      return "pending";
    }
    if (defaultServer.ready) {
      return "running";
    }
  }

  return "stopped";
}

function transformToServerInfo(user: JupyterHubUser): ServerInfo {
  const defaultServer = user.servers[""];
  const status = getServerStatus(user);

  return {
    username: user.name,
    serverName: "",
    status,
    url: defaultServer?.url || null,
    startedAt: defaultServer?.started || null,
    lastActivity: defaultServer?.last_activity || user.last_activity,
    isAdmin: user.admin,
  };
}

export async function getUsers(): Promise<ServerInfo[]> {
  const users = await fetchFromJupyterHub<JupyterHubUser[]>("/users");
  return users.map(transformToServerInfo);
}

export async function getUser(username: string): Promise<ServerInfo> {
  const user = await fetchFromJupyterHub<JupyterHubUser>(`/users/${username}`);
  return transformToServerInfo(user);
}

export async function stopServer(username: string): Promise<void> {
  await fetchFromJupyterHub(`/users/${username}/server`, {
    method: "DELETE",
  });
}

export async function startServer(username: string): Promise<void> {
  await fetchFromJupyterHub(`/users/${username}/server`, {
    method: "POST",
  });
}

export async function bulkStopServers(
  usernames: string[]
): Promise<BulkStopResponse> {
  const results: BulkStopResponse = {
    success: [],
    failed: [],
  };

  await Promise.allSettled(
    usernames.map(async (username) => {
      try {
        await stopServer(username);
        results.success.push(username);
      } catch (error) {
        results.failed.push({
          username,
          error: error instanceof Error ? error.message : "Unknown error",
        });
      }
    })
  );

  return results;
}

export { JupyterHubApiError };

