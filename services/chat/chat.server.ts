"use server"

import { axiosServerApi } from "@/lib/axios/axiosServer";
import { SERVER_URL } from "@/lib/constants";

export async function getChannelMessages(channelID:string, limit:number, after?:string|null): Promise<{messages: IChannelMessage[]}> {
    let query = `${SERVER_URL}/chat/api/message/channel/${channelID}?limit=${limit}`
    if (after) {
        query +=`&after=${after}`
    }
    const response = await axiosServerApi.get(query);
  
  return response.data;
}

