// app/setup/page.tsx
'use client'
import { useEffect, useState } from 'react'
import { useUser, useAuth, useClerk } from '@clerk/nextjs' // Import both
import { useRouter } from 'next/navigation'
import { InitialModal } from '@/components/modals/initial-modal'
import { getUserFirstServer } from '@/services/server/server'

export default function SetupPage() {
  const { user, isLoaded: isUserLoaded } = useUser()
  const { getToken, isSignedIn } = useAuth()
  const { signOut } = useClerk() // Get signOut function
  const router = useRouter()
  const [firstServer, setFirstServer] = useState<IServer | null>(null)

  // TODO: When cookies resetted from backend then need to logout the user
  // do it more carefully

  useEffect(() => {
    const setup = async () => {

      const token = await getToken()
      if (!token || !user) {
        if (isUserLoaded){
          await fetch(`/api/auth/signOut`, {method: 'POST'},)
          await signOut()
          router.push('/sign-in')
        }
        return
      }

      const response = await fetch(`/api/auth/clerk-signin-signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json',  },
        body: JSON.stringify({
          email: user.emailAddresses[0].emailAddress,
          imageUrl: user.imageUrl,
          name: user.fullName || user.id,
          token,
        }),
        credentials: 'include'
      })


      if (!response.ok) {
        await fetch(`/api/auth/signOut`, {method: 'POST'})
        await signOut()
        router.push('/sign-in')
      }

      const respData = await getUserFirstServer()
      const server = respData.server
      if (server?.id) {
        router.push(`/servers/${server.id}`)
      }
      
    }

    setup()
  }, [isUserLoaded, isSignedIn])

   // Show loading state
  if (!isUserLoaded) return <div>Loading Clerk...</div>

  return !firstServer ? <InitialModal /> : <>Redirecting...</>
}

