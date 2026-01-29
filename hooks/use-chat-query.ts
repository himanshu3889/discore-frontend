import qs from "query-string";
import { useEffect, useState } from "react";
import { useChatStore } from "@/stores/chatStore";
import axios from "axios";

interface ChatQueryProps {
  view: string;
  apiUrl: string;
  paramKey: "channelId" | "conversationId";
  paramValue: string;
}

export const useChatQuery = ({
  view,
  apiUrl,
  paramKey,
  paramValue
}: ChatQueryProps) => {
  // FIXME: don't use for state management
  const [status, setStatus] = useState<"loading" | "error" | "success">("loading");
  
  const addFetchedMessages = useChatStore((state) => state.addFetchedMessages);

  useEffect(() => {
    const fetchData = async () => {
      setStatus("loading");
      
      try {
        const url = qs.stringifyUrl(
          {
            url: apiUrl,
            query: {
              [paramKey]: paramValue
            }
          },
          { skipNull: true }
        );

        const { data } = await axios.get(url);
        
        // Handle { items: [] } or direct array
        const messageList = data.items || data;
        addFetchedMessages(view, messageList);
        
        setStatus("success");
      } catch (error) {
        console.error("Failed to fetch messages:", error);
        setStatus("error");
      }
    };

    fetchData();
  }, [view, apiUrl, paramKey, paramValue]);

  // Return compatible interface to old hook
  return {
    status,
    fetchNextPage: () => {},  // Dummy - no pagination for now
    hasNextPage: false,
    isFetchingNextPage: false
  };
};