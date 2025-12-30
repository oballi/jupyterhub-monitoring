import { NextRequest, NextResponse } from "next/server";
import { stopServer, startServer } from "@/lib/jupyterhub";

interface RouteParams {
  params: Promise<{ username: string }>;
}

export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const { username } = await params;
    await stopServer(username);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error stopping server:", error);
    return NextResponse.json(
      {
        message:
          error instanceof Error ? error.message : "Failed to stop server",
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest, { params }: RouteParams) {
  try {
    const { username } = await params;
    await startServer(username);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error starting server:", error);
    return NextResponse.json(
      {
        message:
          error instanceof Error ? error.message : "Failed to start server",
      },
      { status: 500 }
    );
  }
}

