import React from "react";
import { redirectToSignIn } from "@clerk/nextjs";
import { redirect } from "next/navigation";
import { currentProfile } from "@/lib/current-profile";
import { ChatHeader } from "@/components/chat/chat-header";
import { ChatMessages } from "@/components/chat/chat-messages";
import { ChatInput } from "@/components/chat/chat-input";
import { MediaRoom } from "@/components/media-room";
import { WebsocketEvents } from "@/lib/constants";
import { getOrCreateConversation } from "@/services/chat/chat.server";
import { ConversationContent } from "@/components/conversation/conversation-content";

interface UserIdPageProps {
  params: {
    user2Id: string;
  };
  searchParams: {
    video?: boolean;
  };
}

export default async function UserIdPage({
  params: { user2Id },
  searchParams: { video }
}: UserIdPageProps) {

  const profile = await currentProfile();

  if (!profile) return redirectToSignIn();

  const {conversation} = await getOrCreateConversation(user2Id);

  if (!conversation) return redirect(`/conversations`);

  return <ConversationContent conversation={conversation} video={video} />
}


