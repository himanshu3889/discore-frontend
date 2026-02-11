import React from "react";
import { redirectToSignIn } from "@clerk/nextjs";
import { redirect } from "next/navigation";
// #CHAT_MESSAGING
import { currentProfile } from "@/lib/current-profile";
import { getChannel } from "@/services/channel/channel.server";
import { getUserServerMemberProfile } from "@/services/member/member.server";
import { ChannelContent } from "@/components/channel/channel-content";

interface ChannelIdPageProps {
  params: {
    serverId: string;
    channelId: string;
  };
}

export default async function ChannelIdPage({
  params: { channelId, serverId }
}: ChannelIdPageProps) {
  const profile = await currentProfile();

  if (!profile) return redirectToSignIn();

  const {channel} = await getChannel(channelId)
  
  const {member, user} = await getUserServerMemberProfile(serverId)
  const memberUser:IMemberUser = {...member, user} // FIX IT

  if (!channel || !member) return redirect("/");


  return <ChannelContent channel={channel} memberUser={memberUser} paramServerId={serverId} />;
}
