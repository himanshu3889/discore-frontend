"use client"
import { useEffect } from "react";
import { useSocket } from "@/components/providers/socket-provider";
import { useChatStore } from "@/stores/chatStore";

// #CHAT_MESSAGING

type ChatSocketProps = {

  view: string;
};


function isChannelMessage(socketData: any): socketData is IWebsocketMessageChannel {
  return (
    socketData !== null &&
    typeof socketData === "object"
  );
}

export const useChatSocket = ({

  view
}: ChatSocketProps) => {
  const { socket, sendMessage } = useSocket();
  
  const addMessage = useChatStore((state) => state.addMessage);
  const updateMessage = useChatStore((state) => state.updateMessage);
  // const clearMessages = useChatStore((state) => state.clearMessages);

  const subscribe = () => {
    const payload = {
      event: "view_subscribe",
      view: view,
    };
    sendMessage(payload);
  };

  useEffect(() => {
    if (!socket) return;

    const handleMessage = (event: MessageEvent) => {
      try {
        const socketMessage = JSON.parse(event.data);

        if (!isChannelMessage(socketMessage)) {
          console.error("Invalid WebSocket payload:", socketMessage);
          return;
        }

        const { data, action, view:comingView } = socketMessage;

        console.log("coming...")
        console.log({data, action, view, comingView})
        
        if (action === "add") {
          addMessage(view, data);
        }

        if (action === "update") {
          updateMessage(view, data);
        }

      } catch (error) {
        console.error("Failed to parse WebSocket message:", error);
      }
    };

    // If already open, subscribe immediately
    if (socket.readyState === WebSocket.OPEN) {
      subscribe();
    }

    
    socket.addEventListener("message", handleMessage);

    return () => {
      socket.removeEventListener("message", handleMessage);
      // Optional: clear messages when component unmounts
    };
  }, [socket, view]);
};