
type IChannelType = 'TEXT' | 'VOICE' | 'AUDIO' | 'VIDEO';

interface IChannel {
  id: string; 
  name: string;
  type: ChannelType; 
  creatorID: string; 
  serverID: string; 
  createdAt?: string; 
  updatedAt?: string;
  deletedAt?: string | null; 
}

