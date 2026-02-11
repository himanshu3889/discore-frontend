interface IChannelMessage {
  id: string;
  content: string;
  fileUrl: string | null;
  userID: string;
  channelID: string;
  serverID: string;
  createdAt: string;
  editedAt?: string;
  deleted?: boolean;
}


interface IChannelMessageDetailed extends IChannelMessage {
  user: IUser;        // Was optional (?), now required
  // mentions: IUser[];    // Was optional (?), now required  
}