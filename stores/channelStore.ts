import { create } from 'zustand';


interface ChannelStore {
  channels: Record<string, IChannel[]>; // key is serverId
  
  // Actions
  setChannels: (serverId: string, channels: IChannel[]) => void;
  addChannel: (serverId: string, channel: IChannel) => void;
  updateChannel: (serverId: string, channelId: string, channel: Partial<IChannel>) => void;
  deleteChannel: (serverId: string, channelId: string) => void;
  getChannels: (serverId: string) => IChannel[];
  clearServerChannels: (serverId: string) => void;
}

export const useChannelStore = create<ChannelStore>()((set, get) => ({
  channels: {},
  
  setChannels: (serverId, channels) => {
    set((state) => ({
      channels: { ...state.channels, [serverId]: channels }
    }));
  },
  
  addChannel: (serverId, channel) => {
    set((state) => ({
      channels: {
        ...state.channels,
        [serverId]: [...(state.channels[serverId] || []), channel]
      }
    }));
  },
  
  updateChannel: (serverId, channelId, channel) => {
    set((state) => ({
      channels: {
        ...state.channels,
        [serverId]: state.channels[serverId]?.map((c) =>
          c.id === channelId ? { ...c, ...channel } : c
        ) || []
      }
    }));
  },
  
  deleteChannel: (serverId, channelId) => {
    set((state) => ({
      channels: {
        ...state.channels,
        [serverId]: state.channels[serverId]?.filter((c) => c.id !== channelId) || []
      }
    }));
  },
  
  getChannels: (serverId) => get().channels[serverId] || [],
  clearServerChannels: (serverId) => {
    set((state) => {
      const newChannels = { ...state.channels };
      delete newChannels[serverId];
      return { channels: newChannels };
    });
  },
}));