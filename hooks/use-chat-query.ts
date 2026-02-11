import qs from "query-string";
import { useEffect, useState } from "react";
import { useChatStore } from "@/stores/chatStore";
import axios from "axios";
import { useUserStore } from "@/stores/userStore";

// Define allowed parameter keys as a union type
type AllowedChatParamKeys = "channelId" | "conversationId" | "serverId";

// Create type-safe params object
export type QueryParams = Partial<Record<AllowedChatParamKeys, string>>;

interface ChatQueryProps {
  type: "channel" | "conversation";
  view: string;
  apiUrl: string;
  params: QueryParams;
}

export const useChatQuery = ({
  type,
  view,
  apiUrl,
  params
}: ChatQueryProps) => {
  // FIXME: don't use for state management
  const [status, setStatus] = useState<"loading" | "error" | "success">("loading");
  
  const addFetchedMessages = useChatStore((state) => state.addFetchedMessages);
  const addUser = useUserStore((state)=> state.addUser)

  useEffect(() => {
    const fetchData = async () => {
      setStatus("loading");
      
      try {
        const url = qs.stringifyUrl(
          {
            url: apiUrl,
            query: params
          },
          { skipNull: true }
        );

        const { data } = await axios.get(url);

        const messageList = data.items || data;
        // console.log({ messageList });
        
        if (type === "channel") {
        // TypeScript now knows messageList is IChannelMessageDetailed[]
        const channelMessages: IChannelMessage[] = [];
        
        (messageList as IChannelMessageDetailed[]).forEach(({ user, ...message }) => {
          channelMessages.push(message);
          addUser(user);
        });
        
        addFetchedMessages(type, view, channelMessages);
      } else {
        // TypeScript knows this is IDirectMessage[]
        const directMessages = messageList as IDirectMessage[];
        addFetchedMessages(type, view, directMessages);
      }
              
        setStatus("success");
      } catch (error) {
        console.error("Failed to fetch messages:", error);
        setStatus("error");
      }
    };

    fetchData();
  }, [view, apiUrl, params]);

  // Return compatible interface to old hook
  return {
    status,
    fetchNextPage: () => {},  // Dummy - no pagination for now
    hasNextPage: false,
    isFetchingNextPage: false
  };
};