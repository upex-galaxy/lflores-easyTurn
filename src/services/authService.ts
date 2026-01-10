/**
 * Represents the credentials for a login attempt.
 */
interface LoginCredentials {
  email: string;
  password?: string; // Password might not be needed for all auth strategies
}

/**
 * Represents the response from a successful login.
 */
interface LoginResponse {
  user: {
    name: string;
  };
  token: string; // e.g., a JWT
}

/**
 * Simulates a login API call.
 * @param credentials - The user's login credentials.
 * @returns A promise that resolves with the login response.
 */
export async function login(credentials: LoginCredentials): Promise<LoginResponse> {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(credentials),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Failed to login');
  }

  return response.json();
}
