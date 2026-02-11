'use client';

import { ChatHeader } from "@/components/chat/chat-header";
import { ChatInput } from "@/components/chat/chat-input";
import { ChatMessages } from "@/components/chat/chat-messages";
import { MediaRoom } from "@/components/media-room";
import { useChatSocket } from "@/hooks/use-chat-socket";
import { WebsocketEvents } from "@/lib/constants";
import { useRouter } from "next/navigation";

interface ChannelContentProps {
  channel: IChannel; // Use your actual Channel type
  memberUser: IMemberUser;
  paramServerId: string;
}

export function ChannelContent({ channel, memberUser, paramServerId }: ChannelContentProps) {
  const view = `server:${channel.serverID}` // serverId is in channel 
  useChatSocket({ view }); 

  const router = useRouter()

  const serverId = channel.serverID

  if (paramServerId !== serverId){
    router.push(`/servers/${channel.serverID}/channels/${channel.id}`);
  }


  return (
    <div className="bg-white dark:bg-[#313338] flex flex-col h-full">
      <ChatHeader name={channel.name} serverId={serverId} />
      {channel.type === "TEXT" && (
        <>
          <ChatMessages
            name={channel.name}
            chatId={channel.id}
            type="channel"
            view={view}
            apiUrl="/api/messages"
            params={{"channelId": channel.id, serverId: serverId}}
            socketUrl="/api/socket/messages"
            socketQuery={{
              channelId: channel.id,
              serverId: serverId
            }}
          />
          <ChatInput
            name={channel.name}
            view={view}
            type="channel"
            apiUrl="/api/socket/messages"
            query={{
              channelID: channel.id,
              serverID: serverId
            }}
            event={WebsocketEvents.ChannelMessageAdd}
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