import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { token } = await request.json();
    
    // For now, just validate that a token exists
    // In a real implementation, you would validate the token with your backend
    if (token && token.startsWith('mock-token-')) {
      return NextResponse.json({
        success: true,
        data: {
          id: "1",
          email: "test@example.com",
          role: "admin",
          permissions: ["read", "write", "admin"],
        }
      });
    }
    
    return NextResponse.json({
      success: false,
      message: "Invalid token"
    }, { status: 401 });
    
  } catch {
    return NextResponse.json({
      success: false,
      message: "Internal server error"
    }, { status: 500 });
  }
}
