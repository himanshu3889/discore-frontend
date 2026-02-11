"use client"

import { useEffect } from "react";
import { ConversationHeader } from "./conversation-header";
import { ScrollArea } from "@/components/ui/scroll-area";
import { getAllConversations } from "@/services/chat/chat";
import { useConversationStore } from "@/stores/conversationStore";
import { useUserStore } from "@/stores/userStore";
import { ConversationUser } from "./conversation-user";

export function ConversationsSidebar() {
    // Get the conversations; unread messages count, last messages ?

    const setConversations = useConversationStore((store)=> store.setConversations)
    const conversations = useConversationStore((store)=> store.conversations)
    const addUser = useUserStore((store)=> store.addUser)

    async function fetchConversations(){
        try {
            const { conversations: rawConversations } = await getAllConversations();

            const conversations = rawConversations.map(conv => {
            const { user1, user2, ...rest } = conv;
            addUser(user1)
            addUser(user2)
            return rest;
            });

            // console.log({conversations})
            setConversations(conversations)

            
        } catch (error) {
            console.error(error)
        }
    }

    useEffect(()=> {
        fetchConversations()
    }, [])

    return <div className="flex flex-col h-full text-primary w-full dark:bg-[#2b2d31] bg-[#f2f3f5]">
      <ConversationHeader /> 
      <ScrollArea className="flex-1 px-3">
        <div className="mb-2">
        <div className="space-y-[2px]">
            {conversations.map(conversation => {
                let dmUserId = conversation.user2ID
                if (dmUserId == conversation.meID){
                    dmUserId = conversation.user1ID
                }
                return (
            <ConversationUser key={conversation.id} userId={dmUserId}  />
            )}
            )}
        </div>
        </div>
      </ScrollArea>
    </div>
}