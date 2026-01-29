import { NextResponse } from "next/server";
import { currentProfile } from "@/lib/current-profile";
import { createServerInvite } from "@/services/server/server.server";

export async function POST(
  req: Request,
  { params }: { params: { serverId: string } }
) {
  try {
    const profile = await currentProfile();

    if (!profile) return new NextResponse("Unauthorized", { status: 401 });

    const serverID = params.serverId
    if (!serverID)
      return new NextResponse("Server ID Missing.", { status: 400 });

    const server = await createServerInvite({maxUses: null}, serverID)

    return NextResponse.json(server);
  } catch (error) {
    console.error("[SERVER_ID]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}
