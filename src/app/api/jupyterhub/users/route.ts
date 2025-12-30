import { NextResponse } from "next/server";
import { getUsers } from "@/lib/jupyterhub";

export async function GET() {
  try {
    const servers = await getUsers();
    return NextResponse.json(servers);
  } catch (error) {
    console.error("Error fetching users:", error);
    return NextResponse.json(
      {
        message:
          error instanceof Error ? error.message : "Failed to fetch users",
      },
      { status: 500 }
    );
  }
}

