// Enums
type MemberRole = 'ADMIN' |  'MODERATOR' | 'GUEST'

type ChannelType  = 'TEXT' | 'AUDIO' | 'VIDEO'


// Interfaces
interface Profile {
  id: string;
  userId: string;
  name: string;
  imageUrl: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
  // Relations
  servers?: Server[];
  members?: Member[];
  channels?: Channel[];
}

interface Server {
  id: string;
  name: string;
  imageUrl: string;
  inviteCode: string;
  profileId: string;
  createdAt: Date;
  updatedAt: Date;
  // Relations
  profile?: Profile;
  members?: Member[];
  channels?: Channel[];
}

interface Member {
  id: string;
  role: MemberRole;
  profileId: string;
  serverId: string;
  createdAt: Date;
  updatedAt: Date;
  // Relations
  profile?: Profile;
  server?: Server;
  messages?: Message[];
  directMessages?: DirectMessage[];
  conversationsInitiated?: Conversation[];
  conversationsReceived?: Conversation[];
}

interface Channel {
  id: string;
  name: string;
  type: ChannelType;
  profileId: string;
  serverId: string;
  createdAt: Date;
  updatedAt: Date;
  // Relations
  profile?: Profile;
  server?: Server;
  messages?: Message[];
}

interface Message {
  id: string;
  content: string;
  fileUrl: string | null;
  memberId: string;
  channelId: string;
  deleted: boolean;
  createdAt: Date;
  updatedAt: Date;
  // Relations
  member?: Member;
  channel?: Channel;
}

interface Conversation {
  id: string;
  memberOneId: string;
  memberTwoId: string;
  // Relations
  memberOne?: Member;
  memberTwo?: Member;
  directMessages?: DirectMessage[];
}

interface DirectMessage {
  id: string;
  content: string;
  fileUrl: string | null;
  memberId: string;
  conversationId: string;
  deleted: boolean;
  createdAt: Date;
  updatedAt: Date;
  // Relations
  member?: Member;
  conversation?: Conversation;
}