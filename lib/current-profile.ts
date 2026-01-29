import { auth } from "@clerk/nextjs/server";
import { currentUser } from "@clerk/nextjs";

export const currentProfile = async () => {
  const { userId } = auth();
  
  if (!userId) return null;

  const user = await currentUser();
  
  if (!user) return null;

  // Build profile directly from Clerk user data
  const profile: IUser = {
    id: user.id,
    username: user.id,
    name: `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.username || user.emailAddresses[0]?.emailAddress,
    email: user.emailAddresses[0]?.emailAddress,
    imageUrl: user.imageUrl,
  };

  return profile;
};