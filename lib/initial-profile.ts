import { currentUser, redirectToSignIn } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server"; 
import axios from 'axios';
import { BASE_URL } from './constants';

export const initialProfile = async () => {
  const user = await currentUser();
  const { getToken } = auth();

  if (!user) return redirectToSignIn();

  const token = await getToken();
  if (!token) return redirectToSignIn();
  
  const name = user.firstName
  ? `${user.firstName}${user.lastName ? " " + user.lastName : ""}`
  : user.id!;

  
  try {
    // Call your API route directly (on the same server)
    const response = await axios.post(
      `${BASE_URL}/core/api/auth/clerk-signin-signup`,
      {
        email: user.emailAddresses[0].emailAddress,
        imageUrl: user.imageUrl,
        name,
        token,
      }
    );
    
    return null;
  } catch (error) {
    console.error("Profile init failed:", error);
    return null;
  }
};