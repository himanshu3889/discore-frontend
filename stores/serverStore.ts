// ============ SERVER STORE ============

import { create } from 'zustand';

interface ServerStore {
  servers: Record<string, IServer>;
  
  // Actions
  setServers: (servers: IServer[]) => void;
  addServer: (server: IServer) => void;
  updateServer: (serverId: string, server: Partial<IServer>) => void;
  deleteServer: (serverId: string) => void;
  getServer: (serverId: string) => IServer | undefined;
  clearAllServers: () => void;
}

export const useServerStore = create<ServerStore>()((set, get) => ({
  servers: {},
  
  setServers: (servers) => {
    const serverMap = servers.reduce((acc, server) => {
      acc[server.id] = server;
      return acc;
    }, {} as Record<string, IServer>);
    set({ servers: serverMap });
  },
  
  addServer: (server) => {
    set((state) => ({
      servers: { ...state.servers, [server.id]: server }
    }));
  },
  
  updateServer: (serverId, server) => {
    set((state) => ({
      servers: {
        ...state.servers,
        [serverId]: { ...state.servers[serverId], ...server }
      }
    }));
  },
  
  deleteServer: (serverId) => {
    set((state) => {
      const newServers = { ...state.servers };
      delete newServers[serverId];
      return { servers: newServers };
    });
  },
  
  getServer: (serverId) => get().servers[serverId],
  clearAllServers: () => set({ servers: {} }),
}));
