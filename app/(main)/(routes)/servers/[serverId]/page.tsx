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

  // TODO: FIX IT
  const channelId = "2013560678215847936"

  return redirect(`/servers/${params.serverId}/channels/${channelId}`);
  return null

  // const server = await db.server.findUnique({
  //   where: {
  //     id: params.serverId,
  //     members: {
  //       some: {
  //         profileId: profile.id
  //       }
  //     }
  //   },
  //   include: {
  //     channels: {
  //       where: {
  //         name: "general"
  //       },
  //       orderBy: { createdAt: "asc" }
  //     }
  //   }
  // });

  // const initialChannel = server?.channels[0];

  // if (initialChannel?.name !== "general") return null;

  // return redirect(`/servers/${params.serverId}/channels/${initialChannel?.id}`);
}
