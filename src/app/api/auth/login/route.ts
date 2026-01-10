import { NextResponse } from 'next/server';

/**
 * Handles the POST request for user login.
 * @param request - The incoming request object.
 * @returns A response with user data or an error message.
 */
export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    // In a real app, you'd validate the password against a hashed version in your database.
    // Here, we'll just check for a mock user.
    if (email === 'test@example.com' && password === 'password123') {
      // Simulate a successful login
      const user = { name: 'Test User' };
      const token = 'mock-jwt-token'; // Simulate a JWT

      return NextResponse.json({ user, token });
    } else {
      // Simulate a failed login
      return new NextResponse(
        JSON.stringify({ message: 'Invalid email or password' }),
        {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }
  } catch (error) {
    return new NextResponse(
      JSON.stringify({ message: 'An unexpected error occurred' }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
}
