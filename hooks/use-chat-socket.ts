"use client"
import { useEffect, useRef } from "react";
import { useSocket } from "@/components/providers/socket-provider";
import { useChatStore } from "@/stores/chatStore";
import { WebsocketEvents } from "@/lib/constants";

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
  const prevViewRef = useRef(view);
  
  const addMessage = useChatStore((state) => state.addMessage);
  // const updateMessage = useChatStore((state) => state.updateMessage);
  // const clearMessages = useChatStore((state) => state.clearMessages);

  const joinRoom = () => {
    const payload = {
      event: WebsocketEvents.RoomJoin,
      room: view,
    };
    sendMessage(payload);
  };

  useEffect(() => {
    if (!socket) return;

    // If view changed, disconnect to force reconnection with new view
    if (prevViewRef.current !== view) {
      console.log(`Disconnecting socket...`);
      prevViewRef.current = view;
      socket.close();
      return;
    }

    const handleMessage = (msgEvent: MessageEvent) => {
      try {
        const socketMessage = JSON.parse(msgEvent.data);

        if (!isChannelMessage(socketMessage)) {
          console.error("Invalid WebSocket payload:", socketMessage);
          return;
        }

        const {event, data} = socketMessage;

        // console.log("websocket message coming...")
        // console.log({event, data, action, room})
        
        if (event === WebsocketEvents.ChannelMessageAdd) {
          addMessage("channel", view, data);
        }

        if (event === WebsocketEvents.DirectMessageAdd) {
          addMessage("conversation", view, data);
        }

        // if (event === WebsocketEvents.ChannelMessageUpdate) {
        //   updateMessage("channel", view, data);
        // }

      } catch (error) {
        console.error("Failed to parse WebSocket message:", error);
      }
    };

    // If already open, subscribe immediately
    if (socket.readyState === WebSocket.OPEN) {
      joinRoom();
    }

    
    socket.addEventListener("message", handleMessage);

    return () => {
      socket.removeEventListener("message", handleMessage);
      // Optional: clear messages when component unmounts
    };
  }, [socket, view]);
};