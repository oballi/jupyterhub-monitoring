import { NextRequest, NextResponse } from "next/server";
import { bulkStopServers } from "@/lib/jupyterhub";
import type { BulkStopRequest } from "@/types";

export async function POST(request: NextRequest) {
  try {
    const body: BulkStopRequest = await request.json();

    if (!body.usernames || !Array.isArray(body.usernames)) {
      return NextResponse.json(
        { message: "usernames array is required" },
        { status: 400 }
      );
    }

    const result = await bulkStopServers(body.usernames);
    return NextResponse.json(result);
  } catch (error) {
    console.error("Error in bulk stop:", error);
    return NextResponse.json(
      {
        message:
          error instanceof Error ? error.message : "Failed to stop servers",
      },
      { status: 500 }
    );
  }
}

