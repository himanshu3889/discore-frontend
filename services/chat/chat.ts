import { axiosClientApi } from "@/lib/axios/axiosClient";
import { SERVER_URL } from "@/lib/constants";


export async function getAllConversations(): Promise<{conversations: IConversationDetailed[]}> {
    let query = `${SERVER_URL}/chat/api/conversation/all`
    const response = await axiosClientApi.get(query);
    return response.data;
}


