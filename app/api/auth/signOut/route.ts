// app/api/auth/logout/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { clerkClient } from '@clerk/nextjs/server';

export async function POST(request: NextRequest) {
  try {
    // Get Clerk session ID from cookie
    const sessionId = request.cookies.get('__session')?.value;
    
    // Revoke the Clerk session (invalidates it on Clerk's servers)
    if (sessionId) {
      await clerkClient.sessions.revokeSession(sessionId);
    }

    // Clear your custom cookies
    const res = NextResponse.json({ success: true });
    
    res.cookies.set('accessToken', '', {
      httpOnly: false, 
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 0,
    });

    res.cookies.set('refreshToken', '', {
      httpOnly: false,  
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/api/auth/refresh',
      maxAge: 0,
    });

    return res;
  } catch (error) {
    console.error('Server logout error:', error);
    return NextResponse.json(
      { error: 'Logout failed' }, 
      { status: 500 }
    );
  }
}