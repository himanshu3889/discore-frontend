"use client";
// #CHAT_MESSAGING
import React, { Fragment, useRef, ElementRef} from "react";
import { Loader2, ServerCrash } from "lucide-react";
import { format } from "date-fns";

import { ChatWelcome } from "@/components/chat/chat-welcome";
import { ChatItem } from "@/components/chat/chat-item";
import { useChatQuery } from "@/hooks/use-chat-query";
import { useChatSocket } from "@/hooks/use-chat-socket";
import { useChatScroll } from "@/hooks/use-chat-scroll";
import { useChatStore } from "@/stores/chatStore";
import ScrollToBottom, { useScrollToBottom, useSticky } from 'react-scroll-to-bottom';

interface ChatMessagesProps {
  name: string;
  member: IMemberUser;
  chatId: string;
  type: "channel" | "conversation";
  view: string;
  apiUrl: string;
  paramKey: "channelId" | "conversationId";
  paramValue: string;
  socketUrl: string;
  socketQuery: Record<string, string>;
}


const DATE_FORMAT = "d MMM yyyy, HH:mm";

export function ChatMessages({
  name,
  member,
  chatId,
  type,
  view,
  // to fetch messages
  apiUrl, 
  paramKey,
  paramValue,
  // For socket
  socketUrl,
  socketQuery,
}: ChatMessagesProps) {
  const queryKey = `chat:${chatId}`;  // key for querying data
  const addKey = `chat:${chatId}:messages`;
  const updateKey = `chat:${chatId}:messages:update`;

  const chatRef = useRef<ElementRef<"div">>(null);
  const bottomRef = useRef<ElementRef<"div">>(null);

  // Will add the chatId to it so that will be fine ok
  const messages = useChatStore((state) => state.messages[view] || []);

  console.log({messages})

    // FIXME:
    // Move chatSocket to the top level of the server, not channel so could subscribe the server
    // Move to the new server cleanup everything
  const { fetchNextPage, hasNextPage, isFetchingNextPage, status } =
    // Fetch initial messages
    useChatQuery({
      view,
      apiUrl,
      paramKey,
      paramValue
    });
  useChatSocket({view});

  // FIXME: chat scroll will be here
  // useChatScroll({
  //   chatRef,
  //   bottomRef,
  //   loadMore: fetchNextPage,
  //   shouldLoadMore: !isFetchingNextPage && !!hasNextPage,
  //   count: data?.pages?.[0]?.items?.length ?? 0
  // });
  

  if (status === "loading")
    return (
      <div className="flex flex-col flex-1 justify-center items-center">
        <Loader2 className="h-7 w-7 text-zinc-500 animate-spin my-4" />
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          Loading messages...
        </p>
      </div>
    );

    // console.log({data})
  // TODO: After all retry then show this message
  // if (status === "error")
  //   return (
  //     <div className="flex flex-col flex-1 justify-center items-center">
  //       <ServerCrash className="h-7 w-7 text-zinc-500 my-4" />
  //       <p className="text-xs text-zinc-500 dark:text-zinc-400">
  //         Something went wrong!
  //       </p>
  //     </div>
  //   );

  function ScrollButton() {
  const scrollToBottom = useScrollToBottom();
  const [sticky] = useSticky();
  
  console.log("Sticky state:", sticky); // Debug: should log true/false when scrolling
  
  if (sticky) return null;
  
  return (
    <button 
      onClick={() => scrollToBottom()}
      className="absolute bottom-20 right-4 bg-blue-500 text-white px-4 py-2 rounded-full shadow-lg animate-bounce z-10"
    >
      New messages ↓
    </button>
  );
}

  return (
    <div
      className="flex-1 flex flex-col py-4 overflow-y-auto"
      ref={chatRef}
    >
      {!hasNextPage && <div className="flex-1" />}
      <ScrollToBottom 
        className="h-full" 
        followButtonClassName="hidden"
        initialScrollBehavior="auto"
      >
      {!hasNextPage && <ChatWelcome name={name} type={type} />}
      {hasNextPage && (
        <div className="flex justify-center">
          {isFetchingNextPage ? (
            <Loader2 className="h-6 w-6 text-zinc-500 animate-spin my-4" />
          ) : (
            <button
              onClick={() => fetchNextPage()}
              className="text-zinc-500 hover:text-zinc-600 dark:text-zinc-400 text-xs my-4 dark:hover:text-zinc-300 transition"
            >
              Load previous messages
            </button>
          )}
        </div>
      )}
      <div className="flex flex-col-reverse mt-auto">
        {/* TODO: use the virtualization */}
        {messages?.map((message) => (
              <ChatItem
                key={message.id}
                currentMember={member}
                author={message.userID}
                id={message.id}
                content={message.content}
                fileUrl={""}
                deleted={message.deleted}
                timestamp={format(
                  new Date(message.createdAt),
                  DATE_FORMAT
                )}
                isUpdated={Boolean(message?.editedAt)}
                socketQuery={socketQuery}
                socketUrl={socketUrl}
              />
        ))}
        </div>
        <ScrollButton />
      </ScrollToBottom>
      <div ref={bottomRef} />
    </div>
  );
}
