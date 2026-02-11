

interface IServer{
    id: string;
    name: string;
    imageUrl: string;
    createdAt: string;
    updatedAt: string;
}


interface IServerInvite{
    code: string;
    serverID: string;
    createdBy: string;
    maxUses?: number;
    usedCount?: number;
    expiredAt?: string;
    createdAt?: string;
}


interface IServerDetailed extends IServer{
    membership: IMember;
    members: IMemberUser[];
    channels: IChannel[];
}