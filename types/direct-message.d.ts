
interface IConversation{
    id: string;
    user1ID: string;
    user2ID: string;
    createdAt: string;
    updatedAt: string;
    meID: string;
}

interface IDirectMessage{
    id: string;
    content: string;
    fileUrl?: string;
    conversationID: string;
    userID: string;
    createdAt: string;
    updatedAt: string;
    deleted?: boolean;
    editedAt?: string;
}

interface IConversationDetailed extends IConversation{
    user1: IUser;
    user2: IUser;
}

interface IDirectMessageDetailed extends IDirectMessage {
    user: IUser
}