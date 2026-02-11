import { NextResponse } from "next/server";

import { currentProfile } from "@/lib/current-profile";

import { getChannelMessages } from "@/services/chat/chat.server";

const MESSAGES_BATCH = 50;

export async function GET(req: Request) {
  try {
    const profile = await currentProfile();
    const { searchParams } = new URL(req.url);

    const cursor = searchParams.get("cursor");
    const channelId = searchParams.get("channelId");
    const serverId = searchParams.get("serverId");

    if (!profile) return new NextResponse("Unauthorized", { status: 401 });

    if (!channelId)
      return new NextResponse("Channel ID Missing", { status: 400 });

    if (!serverId)
      return new NextResponse("Server ID Missing", { status: 400 });

    const respData = await getChannelMessages(channelId,serverId, MESSAGES_BATCH, cursor)
    const {messages} = respData

    let nextCursor = null;

    if (messages.length === MESSAGES_BATCH) {
      nextCursor = messages[MESSAGES_BATCH - 1].id;
    }

    return NextResponse.json({ items: messages, nextCursor });
  } catch (error) {
    console.error("[MESSAGES_GET]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}
