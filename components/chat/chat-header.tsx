import React from "react";
import { Hash } from "lucide-react";

import { MobileToggle } from "@/components/mobile-toggle";
import { UserAvatar } from "@/components/user-avatar";
import { SocketIndicatior } from "@/components/socket-indicatior";
import { ChatVideoButton } from "@/components/chat/chat-video-button";

interface ChatHeaderProps {
  name: string;  // chat header name
  serverId?: string; // for server messaging
  dmUser?: IUser;  // for dm messaging
}

export function ChatHeader({
  name,
  serverId,
  dmUser,
}: ChatHeaderProps) {
  return (
    <div className="text-md font-semibold px-3 flex items-center h-12 border-neutral-200 dark:border-neutral-800 border-b-2">
      {serverId && <MobileToggle serverId={serverId} />}
      {dmUser && (
        <Hash className="w-5 h-5 text-zinc-500 dark:text-zinc-400 mr-2" />
      )}
      {dmUser && (
        <UserAvatar
          src={dmUser.imageUrl}
          className="h-8 w-8 md:h-8 md:w-8 mr-2"
        />
      )}
      <p className="font-semibold text-md text-black dark:text-white">
        {name}
      </p>
      <div className="ml-auto flex items-center">
        {dmUser && <ChatVideoButton />}
        <SocketIndicatior />
      </div>
    </div>
  );
}
