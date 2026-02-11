import { axiosClientApi } from '@/lib/axios/axiosClient';
import { SERVER_URL } from '@/lib/constants';

// TODO: use the server side urls
export async function getUserFirstServer(): Promise<{server: IServer|null}> {
  const response = await axiosClientApi.get(
    `${SERVER_URL}/core/api/servers/user/first-joined`
  );
  
  return response.data;
}

export async function createServer(data: {name:string, imageUrl:string}): Promise<{server: IServer}> {
  const response = await axiosClientApi.post(
    `${SERVER_URL}/core/api/servers`, data
  );
  
  return response.data;
}

export async function editServer(data: {name:string, imageUrl:string, serverID:string}): Promise<{server: IServer}> {
  const response = await axiosClientApi.patch(
    `${SERVER_URL}/core/api/servers/${data.serverID}`, data
  );
  
  return response.data;
}


export async function getUserJoinedServers(): Promise<{servers: IServer[]}> {
  const response = await axiosClientApi.get(
    `${SERVER_URL}/core/api/servers/user/all-joined`
  );
  
  return response.data;
}


export async function getServerMembersWithProfile(serverID: string): Promise<{members: IMemberUser[]}> {
  const response = await axiosClientApi.get(
    `${SERVER_URL}/core/api/servers/${serverID}/members`
  );
  
  return response.data;
}


export async function getUserServerWithChannels(serverID:string): Promise<{server: IServer, member: IMember, channels: IChannel[]}> {
  const response = await axiosClientApi.get(
    `${SERVER_URL}/core/api/servers/${serverID}/user/channels`
  );
  
  return response.data;
}
