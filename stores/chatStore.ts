// stores/chat-store.ts
import { create } from 'zustand';

type MessageType = "channel" | "conversation";
type AnyMessage = IChannelMessage | IDirectMessage;

// Channel Messages Slice
interface ChannelMessagesSlice {
  channelMessages: Record<string, IChannelMessage[]>;
  
  addChannelMessage: (view: string, message: IChannelMessage) => void;
  updateChannelMessage: (view: string, message: IChannelMessage) => void;
  setChannelMessages: (view: string, messages: IChannelMessage[]) => void;
  getChannelMessages: (view: string) => IChannelMessage[];
  addFetchedChannelMessages: (view: string, messages: IChannelMessage[]) => void;
  clearChannelMessages: (view: string) => void;
  clearAllChannelMessages: () => void;
}

// Direct Messages Slice
interface DirectMessagesSlice {
  directMessages: Record<string, IDirectMessage[]>;
  
  addDirectMessage: (view: string, message: IDirectMessage) => void;
  updateDirectMessage: (view: string, message: IDirectMessage) => void;
  setDirectMessages: (view: string, messages: IDirectMessage[]) => void;
  getDirectMessages: (view: string) => IDirectMessage[];
  addFetchedDirectMessages: (view: string, messages: IDirectMessage[]) => void;
  clearDirectMessages: (view: string) => void;
  clearAllDirectMessages: () => void;
}

// Unified Actions Interface
interface UnifiedActions {
  addMessage: (type: MessageType, view: string, message: AnyMessage) => void;
  updateMessage: (type: MessageType, view: string, message: AnyMessage) => void;
  setMessages: (type: MessageType, view: string, messages: AnyMessage[]) => void;
  getMessages: (type: MessageType, view: string) => AnyMessage[];
  addFetchedMessages: (type: MessageType, view: string, messages: AnyMessage[]) => void;
  clearMessages: (type: MessageType, view: string) => void;
  clearAllMessages: (type: MessageType) => void;
  clearEntireStore: () => void;
}

// Combined Store Type
type ChatStore = ChannelMessagesSlice & DirectMessagesSlice & UnifiedActions;

// Channel Messages Slice Creator
const createChannelMessagesSlice = (set: any, get: any): ChannelMessagesSlice => ({
  channelMessages: {},
  
  addChannelMessage: (view, message) => {
    set((state: ChatStore) => ({
      channelMessages: {
        ...state.channelMessages,
        [view]: [message, ...(state.channelMessages[view] || [])]
      }
    }));
  },
  
  updateChannelMessage: (view, updatedMessage) => {
    set((state: ChatStore) => {
      const currentMessages = state.channelMessages[view] || [];
      return {
        channelMessages: {
          ...state.channelMessages,
          [view]: currentMessages.map((msg) =>
            msg.id === updatedMessage.id ? updatedMessage : msg
          )
        }
      };
    });
  },
  
  setChannelMessages: (view, messages) => {
    set((state: ChatStore) => ({
      channelMessages: {
        ...state.channelMessages,
        [view]: messages
      }
    }));
  },

  addFetchedChannelMessages: (view, messages) => {
    set((state: ChatStore) => ({
      channelMessages: {
        ...state.channelMessages,
        [view]: [...messages]
      }
    }));
  },
          
  getChannelMessages: (view) => {
    return get().channelMessages[view] || [];
  },
  
  clearChannelMessages: (view) => {
    set((state: ChatStore) => {
      const newMessages = { ...state.channelMessages };
      delete newMessages[view];
      return { channelMessages: newMessages };
    });
  },
  
  clearAllChannelMessages: () => {
    set({ channelMessages: {} });
  }
});

// Direct Messages Slice Creator
const createDirectMessagesSlice = (set: any, get: any): DirectMessagesSlice => ({
  directMessages: {},
  
  addDirectMessage: (view, message) => {
    set((state: ChatStore) => ({
      directMessages: {
        ...state.directMessages,
        [view]: [message, ...(state.directMessages[view] || [])]
      }
    }));
  },
  
  updateDirectMessage: (view, updatedMessage) => {
    set((state: ChatStore) => {
      const currentMessages = state.directMessages[view] || [];
      return {
        directMessages: {
          ...state.directMessages,
          [view]: currentMessages.map((msg) =>
            msg.id === updatedMessage.id ? updatedMessage : msg
          )
        }
      };
    });
  },
  
  setDirectMessages: (view, messages) => {
    set((state: ChatStore) => ({
      directMessages: {
        ...state.directMessages,
        [view]: messages
      }
    }));
  },

  addFetchedDirectMessages: (view, messages) => {
    set((state: ChatStore) => ({
      directMessages: {
        ...state.directMessages,
        [view]: [...messages]
      }
    }));
  },
          
  getDirectMessages: (view) => {
    return get().directMessages[view] || [];
  },
  
  clearDirectMessages: (view) => {
    set((state: ChatStore) => {
      const newMessages = { ...state.directMessages };
      delete newMessages[view];
      return { directMessages: newMessages };
    });
  },
  
  clearAllDirectMessages: () => {
    set({ directMessages: {} });
  }
});

// Combined Store with Unified Actions
export const useChatStore = create<ChatStore>()((set, get) => ({
  ...createChannelMessagesSlice(set, get),
  ...createDirectMessagesSlice(set, get),
  
  // Unified add
  addMessage: (type:MessageType, view: string, message: AnyMessage) => {
    if (type === "channel") {
      get().addChannelMessage(view, message as IChannelMessage);
    } else {
      get().addDirectMessage(view, message as IDirectMessage);
    }
  },
  
  // Unified update
  updateMessage: (type:MessageType, view: string, message: AnyMessage) => {
    if (type === "channel") {
      get().updateChannelMessage(view, message as IChannelMessage);
    } else {
      get().updateDirectMessage(view, message as IDirectMessage);
    }
  },
  
  // Unified set
  setMessages: (type:MessageType, view: string, messages: AnyMessage[]) => {
    if (type === "channel") {
      get().setChannelMessages(view, messages as IChannelMessage[]);
    } else {
      get().setDirectMessages(view, messages as IDirectMessage[]);
    }
  },
  
  // Unified get
  getMessages: (type:MessageType, view: string) => {
    if (type === "channel") {
      return get().getChannelMessages(view);
    }
    return get().getDirectMessages(view);
  },
  
  // Unified add fetched
  addFetchedMessages: (type:MessageType, view: string, messages: AnyMessage[]) => {
    if (type === "channel") {
      get().addFetchedChannelMessages(view, messages as IChannelMessage[]);
    } else {
      get().addFetchedDirectMessages(view, messages as IDirectMessage[]);
    }
  },
  
  // Unified clear single view
  clearMessages: (type:MessageType, view: string) => {
    if (type === "channel") {
      get().clearChannelMessages(view);
    } else {
      get().clearDirectMessages(view);
    }
  },
  
  // Unified clear all of one type
  clearAllMessages: (type:MessageType) => {
    if (type === "channel") {
      get().clearAllChannelMessages();
    } else {
      get().clearAllDirectMessages();
    }
  },
  
  // Nuclear option - wipe everything
  clearEntireStore: () => {
    set({ 
      channelMessages: {}, 
      directMessages: {} 
    });
  }
}));