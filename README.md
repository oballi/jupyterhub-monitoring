# JupyterHub Monitor

A modern web dashboard for monitoring and managing JupyterHub servers running on Kubernetes.

## Features

- **Server List**: View all JupyterHub user servers with their status
- **Real-time Updates**: Auto-refresh every 10 seconds
- **Bulk Operations**: Select multiple servers and stop them at once
- **Server Management**: Start/Stop individual servers
- **Search & Filter**: Quickly find users by name
- **Status Indicators**: Visual badges for running, stopped, and pending states

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **UI**: Tailwind CSS + Radix UI
- **State Management**: TanStack Query (React Query)
- **Tables**: TanStack Table
- **Icons**: Lucide React

## Prerequisites

- Node.js 18+ 
- npm or yarn
- JupyterHub instance with API access
- Admin API token from JupyterHub

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy the example environment file and update with your values:

```bash
cp .env.example .env
```

Edit `.env`:

```env
JUPYTERHUB_URL=https://your-jupyterhub.example.com
JUPYTERHUB_API_TOKEN=your-admin-api-token
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Generating JupyterHub API Token

1. Log in to JupyterHub as an admin user
2. Go to **Admin** panel
3. Navigate to **Token** section
4. Generate a new token with admin scope
5. Copy the token to your `.env` file

Or via API:

```bash
curl -X POST https://your-jupyterhub.com/hub/api/users/<admin-username>/tokens \
  -H "Authorization: token <existing-token>" \
  -H "Content-Type: application/json" \
  -d '{"note": "jupyterhub-monitor"}'
```

## Docker

### Build Image

```bash
docker build -t jupyterhub-monitor .
```

### Run Container

```bash
docker run -p 3000:3000 \
  -e JUPYTERHUB_URL=https://your-jupyterhub.com \
  -e JUPYTERHUB_API_TOKEN=your-token \
  jupyterhub-monitor
```

### Docker Compose

```bash
# Create .env file with your configuration
docker-compose up -d
```

## Kubernetes Deployment

### Using Kustomize

1. Update configuration in `k8s/configmap.yaml` and `k8s/secret.yaml`
2. Update the ingress host in `k8s/ingress.yaml`
3. Build and push Docker image to your registry
4. Update image reference in `k8s/deployment.yaml`

```bash
# Apply all resources
kubectl apply -k k8s/

# Or apply individually
kubectl apply -f k8s/namespace.yaml
kubectl apply -f k8s/configmap.yaml
kubectl apply -f k8s/secret.yaml
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml
kubectl apply -f k8s/ingress.yaml
```

### Verify Deployment

```bash
kubectl get pods -n jupyterhub-monitor
kubectl get svc -n jupyterhub-monitor
kubectl get ingress -n jupyterhub-monitor
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/jupyterhub/users` | List all users and their server status |
| DELETE | `/api/jupyterhub/users/{username}/server` | Stop user's server |
| POST | `/api/jupyterhub/users/{username}/server` | Start user's server |
| POST | `/api/jupyterhub/users/bulk-stop` | Stop multiple servers |
| GET | `/api/health` | Health check endpoint |

## Project Structure

```
├── src/
│   ├── app/
│   │   ├── api/              # API routes
│   │   ├── layout.tsx        # Root layout
│   │   └── page.tsx          # Dashboard page
│   ├── components/
│   │   ├── dashboard/        # Dashboard components
│   │   ├── layout/           # Layout components
│   │   └── ui/               # UI components
│   ├── hooks/                # Custom React hooks
│   ├── lib/                  # Utilities and API client
│   └── types/                # TypeScript types
├── k8s/                      # Kubernetes manifests
├── Dockerfile
├── docker-compose.yml
└── package.json
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `JUPYTERHUB_URL` | JupyterHub base URL | Yes |
| `JUPYTERHUB_API_TOKEN` | Admin API token | Yes |

## License

MIT

