
import { create } from 'zustand';

interface MemberStore {
  members: Record<string, IMember[]>; // key is serverId
  membership: Record<string, IMember[]>; // current user membership in the server
  
  // Actions
  setMembers: (serverId: string, members: IMember[]) => void;
  addMember: (serverId: string, member: IMember) => void;
  updateMember: (serverId: string, userId: string, member: Partial<IMember>) => void;
  removeMember: (serverId: string, userId: string) => void;
  getMembers: (serverId: string) => IMember[];
  clearServerMembers: (serverId: string) => void;
}

// FIXME: set the membership
export const useMemberStore = create<MemberStore>()((set, get) => ({
  members: {},
  membership: {},
  
  setMembers: (serverId, members) => {
    set((state) => ({
      members: { ...state.members, [serverId]: members }
    }));
  },
  
  addMember: (serverId, member) => {
    set((state) => ({
      members: {
        ...state.members,
        [serverId]: [...(state.members[serverId] || []), member]
      }
    }));
  },
  
  updateMember: (serverId, userId, member) => {
    set((state) => ({
      members: {
        ...state.members,
        [serverId]: state.members[serverId]?.map((m) =>
          m.userID === userId ? { ...m, ...member } : m
        ) || []
      }
    }));
  },
  
  removeMember: (serverId, userId) => {
    set((state) => ({
      members: {
        ...state.members,
        [serverId]: state.members[serverId]?.filter((m) => m.userID !== userId) || []
      }
    }));
  },
  
  getMembers: (serverId) => get().members[serverId] || [],
  clearServerMembers: (serverId) => {
    set((state) => {
      const newMembers = { ...state.members };
      delete newMembers[serverId];
      return { members: newMembers };
    });
  },
}));