type IMemberRole = 'ADMIN' |  'MODERATOR' | 'GUEST'

interface IMember {
  id: string;
  role: MemberRole;
  userID: string;
  serverID: string;
  createdAt?: string;
  updatedAt?: string;
}

type IMemberUser = IMember & {
  user: IUser;
};
