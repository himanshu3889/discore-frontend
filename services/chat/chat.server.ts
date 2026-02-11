"use server"

import { axiosServerApi } from "@/lib/axios/axiosServer";
import { SERVER_URL } from "@/lib/constants";

export async function getChannelMessages(channelID:string, serverId: string, limit:number, after?:string|null): Promise<{messages: IChannelMessage[]}> {
    let query = `${SERVER_URL}/chat/api/channel/${channelID}/server/${serverId}/messages?limit=${limit}`
    if (after) {
        query +=`&after=${after}`
    }
    const response = await axiosServerApi.get(query);
  
  return response.data;
}


export async function getOrCreateConversation(user2Id: string): Promise<{conversation: IConversationDetailed}> {
    let query = `${SERVER_URL}/chat/api/conversation/user/${user2Id}`
    const response = await axiosServerApi.post(query);
    return response.data;
}

export async function getConversationMessages(conversationId: string): Promise<{conversation: IConversationDetailed, messages: IDirectMessageDetailed[]}> {
    let query = `${SERVER_URL}/chat/api/conversation/${conversationId}/messages`
    const response = await axiosServerApi.get(query);
    return response.data;
}


export async function getAllConversations(): Promise<{conversations: IConversationDetailed[]}> {
    let query = `${SERVER_URL}/chat/api/conversation/all`
    const response = await axiosServerApi.get(query);
    return response.data;
}
