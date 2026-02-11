import { create } from 'zustand';

interface ConversationStore {
  conversations: IConversation[];
  
  // Actions
  setConversations: (conversations: IConversation[]) => void;
  addConversation: (conversation: IConversation) => void;
  addConversations: (conversations: IConversation[]) => void;
  updateConversation: (conversationId: string, conversation: Partial<IConversation>) => void;
  removeConversation: (conversationId: string) => void;
  getConversation: (conversationId: string) => IConversation | undefined;
  getConversationByUserIds: (user1Id: string, user2Id: string) => IConversation | undefined;
  clearConversations: () => void;
}

export const useConversationStore = create<ConversationStore>()((set, get) => ({
  conversations: [],
  
  setConversations: (conversations) => {
    set({ conversations });
  },
  
  addConversation: (conversation) => {
    set((state) => ({
      conversations: [...state.conversations, conversation]
    }));
  },

  addConversations: (conversations) => {
    set((state) => ({
      conversations: [...state.conversations, ...conversations]
    }));
  },

  updateConversation: (conversationId, conversationUpdate) => {
    set((state) => ({
      conversations: state.conversations.map((conv) =>
        conv.id === conversationId ? { ...conv, ...conversationUpdate } : conv
      )
    }));
  },
  
  removeConversation: (conversationId) => {
    set((state) => ({
      conversations: state.conversations.filter((conv) => conv.id !== conversationId)
    }));
  },
  
  getConversation: (conversationId) => {
    return get().conversations.find((conv) => conv.id === conversationId);
  },
  
  getConversationByUserIds: (user1Id, user2Id) => {
    return get().conversations.find(
      (conv) => 
        (conv.user1ID === user1Id && conv.user2ID === user2Id) ||
        (conv.user1ID === user2Id && conv.user2ID === user1Id)
    );
  },
  
  clearConversations: () => {
    set({ conversations: [] });
  }
}));