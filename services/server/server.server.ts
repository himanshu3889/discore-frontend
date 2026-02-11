"use server"

import { axiosServerApi } from "@/lib/axios/axiosServer";
import { SERVER_URL } from "@/lib/constants";

export async function getUserServer(serverID:string): Promise<{server: IServer|null}> {
  const response = await axiosServerApi.get<{server: IServer|null}>(
    `${SERVER_URL}/core/api/servers/${serverID}/user`
  );
  
  return response.data;
}



export async function createServerInvite(data: {maxUses: number|null}, serverID:string): Promise<{server: IServer}> {
  const response = await axiosServerApi.post(
    `${SERVER_URL}/core/api/servers/${serverID}/invite-code`, data
  );
  
  return response.data;
}


export async function acceptServerInvite(inviteCode:string): Promise<{server_id: string}> {
  const response = await axiosServerApi.post(
    `${SERVER_URL}/core/api/servers/accept-invite/${inviteCode}`, {}
  );
  
  return response.data;
}