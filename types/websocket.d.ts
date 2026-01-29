interface IWebsocketMessage{
    event: string;  // eg "chat:message"
    view: string;  // eg "server:serverID"
    action?: "add" | "update"; 
    data?: any;   // eg message data
}

interface IWebsocketMessageChannel extends Omit<IWebsocketMessage, 'data'> {
  data: IChannelMessageDetailed;  
}