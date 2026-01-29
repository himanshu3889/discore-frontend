import React from "react";
import { redirectToSignIn } from "@clerk/nextjs";
import { redirect } from "next/navigation";

import { currentProfile } from "@/lib/current-profile";
import { acceptServerInvite } from "@/services/server/server.server";

interface InviteCodPageProps {
  params: {
    inviteCode: string;
  };
}

export default async function InviteCodPage({
  params: { inviteCode }
}: InviteCodPageProps) {
  const profile = await currentProfile();

  if (!profile) return redirectToSignIn();

  if (!inviteCode) return redirect("/");

  const responseData = await acceptServerInvite(inviteCode)
  const {server_id} = responseData

  if (server_id) return redirect(`/servers/${server_id}`);

  return null;
}
