import { redirectToSignIn } from "@clerk/nextjs";
import { redirect } from "next/navigation";

import { currentProfile } from "@/lib/current-profile";

interface ServerIdPageProps {
  params: {
    serverId: string;
  };
}

export default async function ServerIdPage({ params }: ServerIdPageProps) {
  const profile = await currentProfile();

  if (!profile) return redirectToSignIn();

  return null
  
  // Routing to the first channel will be handle by the server Sidebar
  // return redirect(`/servers/${params.serverId}/channels/${channelId}`);


  // const initialChannel = server?.channels[0];

  // if (initialChannel?.name !== "general") return null;

  // return redirect(`/servers/${params.serverId}/channels/${initialChannel?.id}`);
}
