'use client';

import { ChatHeader } from "@/components/chat/chat-header";
import { ChatInput } from "@/components/chat/chat-input";
import { ChatMessages } from "@/components/chat/chat-messages";
import { MediaRoom } from "@/components/media-room";
import { useChatSocket } from "@/hooks/use-chat-socket";
import { WebsocketEvents } from "@/lib/constants";
import { useUserStore } from "@/stores/userStore";

interface ConversationContentProps {
  conversation: IConversationDetailed
  video?: boolean;
}

export function ConversationContent({ conversation, video }: ConversationContentProps) {
  const view = `direct:${conversation.id}` 
  useChatSocket({ view }); 


  let currUser = conversation.user1
  let dmUser = conversation.user2
  if (dmUser.id == conversation.meID){
    dmUser = conversation.user1
    currUser = conversation.user2
  }

//   console.log({conversation})

  const addUsers =  useUserStore((store)=> store.addUsers)
  const setCurrentUser = useUserStore((store)=> store.setCurrentUser)
  addUsers([dmUser, currUser])
  setCurrentUser(currUser)

  return (
    <div className="bg-white dark:bg-[#313338] flex flex-col h-full">
      {/* Chat Header require a fix to work with the conversations */}
      {/* FIXME: CHAT HEADER WORKS FOR BOTH */}
      <ChatHeader
        name={dmUser.name}
        dmUser={dmUser}
      />
      {video && <MediaRoom chatId={conversation.id} video audio />}
      {!video && (
        <>
          <ChatMessages
            name={dmUser.name} 
            chatId={conversation.id}
            type="conversation"
            view={view}
            apiUrl="/api/direct-messages"
            params={{"conversationId": conversation.id}}
            socketUrl="/api/socket/direct-messages"
            socketQuery={{
              conversationId: conversation.id
            }}
          />
          <ChatInput
            name={dmUser.name}
            type="conversation"
            apiUrl="/api/socket/direct-messages"
            query={{
              conversationId: conversation.id
            }}
            view={view}
            event={WebsocketEvents.DirectMessageAdd}
          />
        </>
      )}
    </div>
  );
 
}