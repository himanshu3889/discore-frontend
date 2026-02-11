// app/servers/[serverId]/layout.tsx
import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { ConversationsSidebar } from "@/components/conversation/conversations-sidebar";

export default async function ConversationLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: { serverId: string };
}) {
  // Server-side auth check
  const { userId } = auth();
  if (!userId) {
    redirect("/sign-in");
  }


  return (
    <div className="h-full">
      <div className="hidden md:flex h-full w-60 z-20 flex-col fixed inset-y-0">
        <ConversationsSidebar/>
      </div>
      <main className="h-full md:pl-60">{children}</main>
    </div>
  );
}