import { create } from 'zustand';

interface UserStore {
  currentUser: IUser | null;
  users: Record<string, IUser>;
  
  // Actions
  setUsers: (users: IUser[]) => void;
  addUsers: (users: IUser[]) => void;
  setCurrentUser: (user: IUser) => void;
  addUser: (user: IUser) => void;
  updateUser: (userId: string, user: Partial<IUser>) => void;
  getUser: (userId: string) => IUser | undefined;
  removeUser: (userId: string) => void;
  clearUsers: () => void;
}

export const useUserStore = create<UserStore>()((set, get) => ({
  currentUser: null,
  users: {},

  setCurrentUser: (user)=>{
    set((state) => ({
      currentUser: { ...(state?.currentUser || {}), ...user }
    }));
  },

  setUsers: (users) => {
    const userMap = users.reduce((acc, user) => {
      acc[user.id] = user;
      return acc;
    }, {} as Record<string, IUser>);
    set({ users: userMap });
  },

  addUsers: (users) => {
  set((state) => ({
    users: {
      ...state.users,
      ...users.reduce((acc, user) => {
        acc[user.id] = user;
        return acc;
      }, {} as Record<string, IUser>)
    }
  }));
},
  
  
  addUser: (user) => {
    if (!user){
      return
    }
    set((state) => ({
      users: { ...state.users, [user.id]: user }
    }));
  },
  
  updateUser: (userId, user) => {
    set((state) => ({
      users: {
        ...state.users,
        [userId]: { ...state.users[userId], ...user }
      }
    }));
  },
  
  getUser: (userId) => {
    return get().users[userId];
  },
  
  removeUser: (userId) => {
    set((state) => {
      const newUsers = { ...state.users };
      delete newUsers[userId];
      return { users: newUsers };
    });
  },
  
  clearUsers: () => set({ users: {} }),
}));
