import React from "react";
import { redirectToSignIn } from "@clerk/nextjs";
import { redirect } from "next/navigation";
import { currentProfile } from "@/lib/current-profile";
import { ChatHeader } from "@/components/chat/chat-header";
import { ChatMessages } from "@/components/chat/chat-messages";
import { ChatInput } from "@/components/chat/chat-input";
import { MediaRoom } from "@/components/media-room";
import { getUserServerMemberProfile } from "@/services/member/member.server";
import { useChatSocket } from "@/hooks/use-chat-socket";
import { WebsocketEvents } from "@/lib/constants";

// DELETE IT
interface MemberIdPageProps {
  params: {
    memberId: string;
    serverId: string;
  };
  searchParams: {
    video?: boolean;
  };
}

export default async function MemberIdPage({
  params: { memberId, serverId },
  searchParams: { video }
}: MemberIdPageProps) {
  // const profile = await currentProfile();

  // if (!profile) return redirectToSignIn();

  // const {member, user} = await getUserServerMemberProfile(serverId)
  // const memberUser:IMemberUser = {
  //   ...member,
  //   user: user,
  // };


  // if (!memberUser) return redirect("/");

  // const conversation = await getOrCreateConversation(
  //   memberUser.id,
  //   memberId
  // );

  // if (!conversation) return redirect(`/servers/${serverId}`);

  // const { memberOne, memberTwo } = conversation;

  // const otherMember =
  //   memberOne.profileId === profile.id ? memberTwo : memberOne;

  // const view = `direct:${conversation.id}`

  // return (
  //   <div className="bg-white dark:bg-[#313338] flex flex-col h-full">
  //     <ChatHeader
  //       imageUrl={otherMember.profile.imageUrl}
  //       name={otherMember.profile.name}
  //       serverId={serverId}
  //       type="conversation"
  //     />
  //     {video && <MediaRoom chatId={conversation.id} video audio />}
  //     {!video && (
  //       <>
  //         <ChatMessages
  //           name={otherMember.profile.name}
  //           chatId={conversation.id}
  //           type="conversation"
  //           view={view}
  //           apiUrl="/api/direct-messages"
  //           params={{"conversationId": conversation.id}}
  //           socketUrl="/api/socket/direct-messages"
  //           socketQuery={{
  //             conversationId: conversation.id
  //           }}
  //         />
  //         <ChatInput
  //           name={otherMember.profile.name}
  //           type="conversation"
  //           apiUrl="/api/socket/direct-messages"
  //           query={{
  //             conversationId: conversation.id
  //           }}
  //           view={view}
  //           event={WebsocketEvents.DirectMessageAdd}
  //         />
  //       </>
  //     )}
  //   </div>
  // );
}
