// app/api/auth/clerk-signin-signup/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { SERVER_URL } from '@/lib/constants';
import { axiosServerApi } from '@/lib/axios/axiosServer';

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { email, imageUrl, name, token } = body;

  // Check if user already has tokens
  const existingAccessToken = request.cookies.get('accessToken')?.value;
  const existingRefreshToken = request.cookies.get('refreshToken')?.value;  // TODO: need to use it if we have not access token but having refresh

  if (existingAccessToken) {
    console.log('User already has tokens, skipping backend call');
    return NextResponse.json({ success: true, alreadyAuthenticated: true });
  }

  try {
    const response = await axiosServerApi.post(
      `${SERVER_URL}/core/api/auth/clerk-signin-signup`,
      { email, imageUrl, name },
      {
        headers: { Authorization: `Clerk ${token}` },
        timeout: 10000,
      }
    );

    const { accessToken, refreshToken } = response.data;
    
    // Create the response FIRST
    const res = NextResponse.json({ success: true });

    // TODO: generalize this
    // Set cookies ON THAT RESPONSE
    res.cookies.set('accessToken', accessToken, {
      httpOnly: false,
      secure: false,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24, // 1 day
    });

    res.cookies.set('refreshToken', refreshToken, {
      httpOnly: false,
      secure: false,
      sameSite: 'lax',
      path: '/api/auth/refresh',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    console.log("Cookies set on response:", { accessToken, refreshToken });

    return res; // Return the response with cookies
  } catch (error) {
    return NextResponse.json(
      { error: 'Sign in failed' }, 
      { status: 500 }
    );
  }
}