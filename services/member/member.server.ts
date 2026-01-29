"use server"

import { axiosServerApi } from "@/lib/axios/axiosServer";
import { SERVER_URL } from "@/lib/constants";

export async function getUserServerMember(serverID:string): Promise<{member: IMember}> {
  const response = await axiosServerApi.get(
    `${SERVER_URL}/core/api/members/user/server/${serverID}`
  );
  
  return response.data;
}


export async function getUserServerMemberProfile(serverID:string): Promise<{member: IMember, user: IUser}> {
  const response = await axiosServerApi.get(
    `${SERVER_URL}/core/api/members/user/profile/server/${serverID}`
  );
  
  return response.data;
}