'use client';

import React, { use, useEffect } from "react";
import { Hash, Loader2, Mic, ShieldAlert, ShieldCheck, Video } from "lucide-react";
import { ServerHeader } from "@/components/server/server-header";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ServerSearch } from "@/components/server/server-search";
import { Separator } from "@/components/ui/separator";
import { ServerSection } from "@/components/server/server-section";
import { ServerChannel } from "@/components/server/server-channel";
import { ServerMember } from "@/components/server/server-member";
import { useServerStore } from "@/stores/serverStore";
import { useChannelStore } from "@/stores/channelStore";
import { getUserServerWithChannels } from "@/services/server/server";
import { getServerMembersWithProfile } from "@/services/server/server";
import { useMemberStore } from "@/stores/memberStore";
import { useRouter, usePathname } from "next/navigation";
import { useUserStore } from "@/stores/userStore";
import { ReactNode } from "react";

const iconMap: Record<string, ReactNode> = {
  ["TEXT"]: <Hash className="mr-2 h-4 w-4" />,
  ["AUDIO"]: <Mic className="mr-2 h-4 w-4" />,
  ["VIDEO"]: <Video className="mr-2 h-4 w-4" />
};

const roleIconMap = {
  ["GUEST"]: null,
  ["MODERATOR"]: <ShieldCheck className="h-4 w-4 mr-2 text-indigo-500" />,
  ["ADMIN"]: <ShieldAlert className="h-4 w-4 mr-2 text-rose-500" />
};

interface ServerSidebarProps {
  serverId: string;
}

export function ServerSidebar({ serverId }: ServerSidebarProps) {
  // NEED to fetch the current user membership in the server
  const role = "ADMIN" // FIXME:

  const { addServer, server } = useServerStore(({ addServer, servers }) => ({ addServer, server: servers[serverId]  }));
  const { setChannels, channels } = useChannelStore(({ setChannels, channels }) => ({
    setChannels,
    channels: channels[serverId] || [] 
  }));
  const { setMembers, members } = useMemberStore(({ setMembers, members }) => ({ setMembers, members: members[serverId] || []  }));
  const addUser = useUserStore((state)=> state.addUser)

  const textChannels = channels.filter(channel => channel.type === "TEXT");
  const audioChannels = channels.filter(channel => channel.type === "AUDIO");
  const videoChannels = channels.filter(channel => channel.type === "VIDEO");

  const router = useRouter();
  const pathname = usePathname();

 
  async function fetchServerChannels(){
    // SET MEMBERSHIP
    const {server, member, channels} = await getUserServerWithChannels(serverId)
    addServer(server)
    setChannels(server.id, channels)
  }

  async function fetchServerMembers(){
    const {members} = await getServerMembersWithProfile(serverId)
    setMembers(serverId, members)
    // Update the user
    members.forEach((member)=> {
      addUser(member.user)
    })
  }

  useEffect(()=> {
    fetchServerChannels()
    fetchServerMembers()
  }, [serverId])


  useEffect(() => {
    // Redirect only if URL is missing channel part
    if (pathname && !pathname.includes('/channels/') && channels.length > 0) {
        const firstChannel = channels[0];
        router.replace(`/servers/${serverId}/channels/${firstChannel.id}`);
      }
  }, [server, channels]);


  if (!server){
    return <div className="flex flex-col h-full text-primary w-full dark:bg-[#2b2d31] bg-[#f2f3f5]">
      <div className="flex flex-col flex-1 justify-center items-center">
        <Loader2 className="h-7 w-7 text-zinc-500 animate-spin my-4" />
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          Loading server...
        </p>
      </div>
    </div>
  }

  
  return (
    <div className="flex flex-col h-full text-primary w-full dark:bg-[#2b2d31] bg-[#f2f3f5]">
      <ServerHeader server={server} role={role} /> 
      <ScrollArea className="flex-1 px-3">
        <div className="mt-2">
          <ServerSearch
            data={[
              {
                label: "Text Channels",
                type: "channel",
                data: textChannels.map(channel => ({
                  id: channel.id,
                  name: channel.name,
                  icon: iconMap[channel.type]
                }))
              },
              {
                label: "Voice Channels",
                type: "channel",
                data: audioChannels.map(channel => ({
                  id: channel.id,
                  name: channel.name,
                  icon: iconMap[channel.type]
                }))
              },
              {
                label: "Video Channels",
                type: "channel",
                data: videoChannels.map(channel => ({
                  id: channel.id,
                  name: channel.name,
                  icon: iconMap[channel.type]
                }))
              },
              // {
              //   label: "Members",
              //   type: "member",
              //   data: members?.map((member) => ({
              //     id: member.id,
              //     name: member.user?.name,
              //     icon: roleIconMap[member.role]
              //   }))
              // }
            ]}
          />
        </div>
        <Separator className="bg-zinc-200 dark:bg-zinc-700 rounded-md my-2" />
        {!!textChannels.length && (
          <div className="mb-2">
            <ServerSection sectionType="channels" channelType="TEXT" role={role} label="Text Channels" />
            <div className="space-y-[2px]">
              {textChannels.map(channel => (
                <ServerChannel key={channel.id} channel={channel} role={role} server={server} />
              ))}
            </div>
          </div>
        )}
        {!!audioChannels.length && (
          <div className="mb-2">
            <ServerSection sectionType="channels" channelType="AUDIO" role={role} label="Voice Channels" />
            <div className="space-y-[2px]">
              {audioChannels.map(channel => (
                <ServerChannel key={channel.id} channel={channel} role={role} server={server} />
              ))}
            </div>
          </div>
        )}
        {!!videoChannels.length && (
          <div className="mb-2">
            <ServerSection sectionType="channels" channelType="VIDEO" role={role} label="Video Channels" />
            <div className="space-y-[2px]">
              {videoChannels.map(channel => (
                <ServerChannel key={channel.id} channel={channel} role={role} server={server} />
              ))}
            </div>
          </div>
        )}
        {!!members.length && (
          <div className="mb-2">
            <ServerSection sectionType="members" role={role} label="Members" server={server} />
            <div className="space-y-[2px]">
              {members.map(member => (
                <ServerMember key={member.id} member={member} server={server} />
              ))}
            </div>
          </div>
        )}
      </ScrollArea>
    </div>
  );
}