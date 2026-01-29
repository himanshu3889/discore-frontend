// stores/chat-store.ts
import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';


interface ChatState {
  messages: Record<string, IChannelMessageDetailed[]>;
  
  // Actions
  addMessage: (view: string, message: IChannelMessageDetailed) => void;
  updateMessage: (view: string, message: IChannelMessageDetailed) => void;
  setMessages: (view: string, messages: IChannelMessageDetailed[]) => void;
  getMessages: (view: string) => IChannelMessageDetailed[];
  addFetchedMessages: (view: string, messages: IChannelMessageDetailed[]) => void;
  
  // Clear methods
  clearMessages: (view: string) => void;
  clearAllMessages: () => void;
}

export const useChatStore = create<ChatState>()(
    (set, get) => ({
      messages: {},
      
      addMessage: (view, message) => {
        set((state) => ({
          messages: {
            ...state.messages,
            [view]: [message, ...(state.messages[view] || [])]  // will reverse it
          }
        }));
      },
      
      updateMessage: (view, updatedMessage) => {
        set((state) => {
          const currentMessages = state.messages[view] || [];
          return {
            messages: {
              ...state.messages,
              [view]: currentMessages.map((msg) =>
                msg.id === updatedMessage.id ? updatedMessage : msg
              )
            }
          };
        });
      },
      
      setMessages: (view, messages) => {
        set((state) => ({
          messages: {
            ...state.messages,
            [view]: messages
          }
        }));
      },

      // New method for fetched data (same as setMessages now, but separate for future customization)
      addFetchedMessages: (view, messages) => {
        set((state) => ({
          messages: {
            ...state.messages,
            [view]: [...messages]
          }
        }));
      },
          
      getMessages: (view) => {
        return get().messages[view] || [];
      },
      
      // Clear specific chat
      clearMessages: (view) => {
        set((state) => {
          const newMessages = { ...state.messages };
          delete newMessages[view];
          return { messages: newMessages };
        });
      },
      
      // Clear everything
      clearAllMessages: () => {
        set({ messages: {} });
      }
    })
);