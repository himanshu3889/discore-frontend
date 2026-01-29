'use client'

import React, { useEffect, useState } from "react";
import { UserButton, useUser } from "@clerk/nextjs";
import { NavigationAction } from "@/components/navigation/navigation-action";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { NavigationItem } from "@/components/navigation/navigation-item";
import { ModeToggle } from "@/components/mode-toggle";
import { getUserJoinedServers } from "@/services/server/server";

export function NavigationSidebar() {
  const { user, isLoaded: isUserLoaded } = useUser()
  const [servers, setServers] = useState<IServer[]>([])

  const fetchUserServers = async () => {
    try {
      if (!user){
      return
    }
    const respData = await getUserJoinedServers()
    setServers(respData.servers)
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(()=> {
    fetchUserServers()
  }, [user])

  return (
    <div className="space-y-4 flex flex-col h-full items-center text-primary w-full dark:bg-[#1e1f22] bg-[#e3e5e8] py-3">
      <NavigationAction />
      <Separator className="h-[2px] bg-zinc-300 dark:bg-zinc-700 rounded-md w-10 mx-auto" />
      <ScrollArea className="flex-1 w-full">
        {servers.map((server:IServer) => (
          <div key={server.id} className="mb-4">
            <NavigationItem
              id={server.id}
              imageUrl={server.imageUrl}
              name={server.name}
            />
          </div>
        ))}
      </ScrollArea>
      <div className="pb-3 mt-auto flex items-center flex-col gap-y-4">
        <ModeToggle />
        <UserButton
          afterSignOutUrl="/"
          appearance={{
            elements: {
              avatarBox: "h-[48px] w-[48px]"
            }
          }}
        />
      </div>
    </div>
  );
}
