import useAuthStore from '@/stores/authStore';

/**
 * A custom hook to access the authentication state and actions.
 * This hook simplifies the usage of the auth store in components.
 * @returns The authentication state and actions from the `useAuthStore`.
 */
export const useAuth = () => {
  const state = useAuthStore((s) => s);
  return state;
};
