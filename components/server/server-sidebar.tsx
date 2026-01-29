import React from "react";
import { redirect } from "next/navigation";
import { Hash, Mic, ShieldAlert, ShieldCheck, Video } from "lucide-react";

import { currentProfile } from "@/lib/current-profile";
import { db } from "@/lib/db";

import { ServerHeader } from "@/components/server/server-header";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ServerSearch } from "@/components/server/server-search";
import { Separator } from "@/components/ui/separator";
import { ServerSection } from "@/components/server/server-section";
import { ServerChannel } from "@/components/server/server-channel";
import { ServerMember } from "@/components/server/server-member";
import { getUserServerWithChannels } from "@/services/server/server.server";

const iconMap = {
  ["TEXT"]: <Hash className="mr-2 h-4 w-4" />,
  ["AUDIO"]: <Mic className="mr-2 h-4 w-4" />,
  ["VIDEO"]: <Video className="mr-2 h-4 w-4" />
};

const roleIconMap = {
  ["GUEST"]: null,
  ["MODERATOR"]: (
    <ShieldCheck className="h-4 w-4 mr-2 text-indigo-500" />
  ),
  ["ADMIN"]: <ShieldAlert className="h-4 w-4 mr-2 text-rose-500" />
};

export async function ServerSidebar({ serverId }: { serverId: string }) {
  const profile = await currentProfile();

  if (!profile) return redirect("/");

  const {server, channels} = await getUserServerWithChannels(serverId)

  const textChannels = channels.filter(
    (channel:IChannel) => channel.type === "TEXT"
  );
  const audioChannels = channels.filter(
    (channel:IChannel) => channel.type === "AUDIO"
  );
  const videoChannels = channels.filter(
    (channel:IChannel) => channel.type === "VIDEO"
  );

  const members: IMemberUser[] = []

  if (!server) return redirect("/");

  const role:IMemberRole = "ADMIN"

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
                data: textChannels?.map((channel:IChannel) => ({
                  id: channel.id,
                  name: channel.name,
                  icon: iconMap[channel.type]
                }))
              },
              {
                label: "Voice Channels",
                type: "channel",
                data: audioChannels?.map((channel:IChannel) => ({
                  id: channel.id,
                  name: channel.name,
                  icon: iconMap[channel.type]
                }))
              },
              {
                label: "Video Channels",
                type: "channel",
                data: videoChannels?.map((channel:IChannel) => ({
                  id: channel.id,
                  name: channel.name,
                  icon: iconMap[channel.type]
                }))
              },
              // {
              //   label: "Members",
              //   type: "member",
              //   data: members?.map((member:IMember) => ({
              //     id: member.id,
              //     name: member.profile?.name,
              //     icon: roleIconMap[member.role]
              //   }))
              // }
            ]}
          />
        </div>
        <Separator className="bg-zinc-200 dark:bg-zinc-700 rounded-md my-2" />
        {!!textChannels?.length && (
          <div className="mb-2">
            <ServerSection
              sectionType="channels"
              channelType={"TEXT"}
              role={role}
              label="Text Channels"
            />
            <div className="space-y-[2px]">
              {textChannels.map((channel:IChannel) => (
                <ServerChannel
                  key={channel.id}
                  channel={channel}
                  role={role}
                  server={server}
                />
              ))}
            </div>
          </div>
        )}
        {!!audioChannels?.length && (
          <div className="mb-2">
            <ServerSection
              sectionType="channels"
              channelType={"AUDIO"}
              role={role}
              label="Voice Channels"
            />
            <div className="space-y-[2px]">
              {audioChannels.map((channel:IChannel) => (
                <ServerChannel
                  key={channel.id}
                  channel={channel}
                  role={role}
                  server={server}
                />
              ))}
            </div>
          </div>
        )}
        {!!videoChannels?.length && (
          <div className="mb-2">
            <ServerSection
              sectionType="channels"
              channelType={"VIDEO"}
              role={role}
              label="Video Channels"
            />
            <div className="space-y-[2px]">
              {videoChannels.map((channel:IChannel) => (
                <ServerChannel
                  key={channel.id}
                  channel={channel}
                  role={role}
                  server={server}
                />
              ))}
            </div>
          </div>
        )}
        {!!members?.length && (
          <div className="mb-2">
            <ServerSection
              sectionType="members"
              role={role}
              label="Members"
              server={server}
            />
            <div className="space-y-[2px]">
              {members.map((member) => (
                <ServerMember key={member.id} member={member} server={server} />
              ))}
            </div>
          </div>
        )}
      </ScrollArea>
    </div>
  );
}
