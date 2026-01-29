interface IChannelMessage {
  id: string;
  content: string;
  fileUrl: string | null;
  userID: string;
  channelID: string;
  serverID: string;
  deleted: boolean;
  createdAt: string;
  editedAt?: string;
}


interface IChannelMessageDetailed extends IChannelMessage {
  author: IUser;        // Was optional (?), now required
  mentions: IUser[];    // Was optional (?), now required  
}