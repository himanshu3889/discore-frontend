import React from "react";
import { redirectToSignIn } from "@clerk/nextjs";
import { redirect } from "next/navigation";
// #CHAT_MESSAGING
import { currentProfile } from "@/lib/current-profile";
import { ChatHeader } from "@/components/chat/chat-header";
import { ChatInput } from "@/components/chat/chat-input";
import { ChatMessages } from "@/components/chat/chat-messages";
import { MediaRoom } from "@/components/media-room";
import { getChannel } from "@/services/channel/channel.server";
import { getUserServerMember, getUserServerMemberProfile } from "@/services/member/member.server";
import { useChatSocket } from "@/hooks/use-chat-socket";

interface ChannelIdPageProps {
  params: {
    serverId: string;
    channelId: string;
  };
}

export default async function ChannelIdPage({
  params: { channelId, serverId }
}: ChannelIdPageProps) {
  const profile = await currentProfile();

  if (!profile) return redirectToSignIn();

  const {channel} = await getChannel(channelId)
  
  const {member, user} = await getUserServerMemberProfile(serverId)
  const memberUser:IMemberUser = {...member, user}

  if (!channel || !member) return redirect("/");

  const view = `server:${serverId}`
  // useChatSocket({view});


  return (
    <div className="bg-white dark:bg-[#313338] flex flex-col h-full">
      <ChatHeader
        name={channel.name}
        serverId={serverId}
        type="channel"
      />
      {channel.type === "TEXT" && (
        <>
          <ChatMessages
            member={memberUser}
            name={channel.name}
            chatId={channel.id}
            type="channel"
            view={view}

            apiUrl="/api/messages"
            paramKey="channelId"
            paramValue={channel.id}
            socketUrl="/api/socket/messages"
            socketQuery={{
              channelId: channel.id,
              serverId: channel.serverID
            }}
          />
          <ChatInput
            name={channel.name}
            view={view}
            type="channel"
            apiUrl="/api/socket/messages"
            query={{
              channelID: channel.id,
              serverID: channel.serverID
            }}
            event="channel-message"
          />
        </>
      )}
      {channel.type === "AUDIO" && (
        <MediaRoom chatId={channel.id} video={false} audio={true} />
      )}
      {channel.type === "VIDEO" && (
        <MediaRoom chatId={channel.id} video={true} audio={true} />
      )}
    </div>
  );
}
