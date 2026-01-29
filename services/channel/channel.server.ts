import { axiosServerApi } from "@/lib/axios/axiosServer";
import { SERVER_URL } from "@/lib/constants";


export async function getChannel(channelID:string): Promise<{channel: IChannel}> {
  const response = await axiosServerApi.get(
    `${SERVER_URL}/core/api/channels/${channelID}`
  );
  
  return response.data;
}

export async function createChannel(data: {name: string, type:string, serverID:string}): Promise<{channel: IChannel}> {
  const response = await axiosServerApi.post(
    `${SERVER_URL}/core/api/channels`, data
  );
  
  return response.data;
}

export async function updateChannel(data: {name: string, type:string}, channelID:string): Promise<{channel: IChannel}> {
  const response = await axiosServerApi.patch(
    `${SERVER_URL}/core/api/channels/${channelID}`, data
  );
  
  return response.data;
}

export async function deleteChannel(channelID:string): Promise<any> {
  const response = await axiosServerApi.delete(
    `${SERVER_URL}/core/api/channels/${channelID}`
  );
  
  return response.data;
}