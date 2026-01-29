// app/api/auth/refresh/route.ts
import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';

export async function POST(request: NextRequest) {
  const refreshToken = request.cookies.get('refreshToken')?.value;

  if (!refreshToken) {
    return NextResponse.json({ error: 'No token' }, { status: 401 });
  }

  try {
    const response = await axios.post(
      `${process.env.API_URL}/auth/refresh`,
      { refreshToken }
    );

    const { accessToken } = response.data;
    const res = NextResponse.json({ accessToken });

    // Set NEW access token cookie
    res.cookies.set('accessToken', accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/',
      maxAge: 60 * 60, // 1 hour
    });

    return res;
  } catch {
    const res = NextResponse.json({ error: 'Refresh failed' }, { status: 401 });
    res.cookies.delete('accessToken');
    res.cookies.delete('refreshToken');
    return res;
  }
}