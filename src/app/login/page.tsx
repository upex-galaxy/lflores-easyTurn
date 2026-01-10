"use client";

import Link from "next/link";
import { useReducer } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import useAuthStore from "@/stores/authStore";
import { login as loginService } from "@/services/authService";

/**
 * The initial state for the login form.
 */
const initialState = {
  email: "",
  password: "",
  error: "",
  isLoading: false,
};

type State = typeof initialState;

type Action =
  | { type: "SET_FIELD"; field: "email" | "password"; value: string }
  | { type: "SET_ERROR"; error: string }
  | { type: "SET_LOADING"; isLoading: boolean }
  | { type: "RESET" };

/**
 * Reducer function to manage the state of the login form.
 * @param state - The current state.
 * @param action - The dispatched action.
 * @returns The new state.
 */
function loginReducer(state: State, action: Action): State {
  switch (action.type) {
    case "SET_FIELD":
      return { ...state, [action.field]: action.value, error: "" };
    case "SET_ERROR":
      return { ...state, error: action.error, isLoading: false };
    case "SET_LOADING":
      return { ...state, isLoading: action.isLoading, error: "" };
    case "RESET":
      return initialState;
    default:
      return state;
  }
}

/**
 * The login page component.
 * Handles user authentication.
 */
export default function LoginPage() {
  const [state, dispatch] = useReducer(loginReducer, initialState);
  const { email, password, error, isLoading } = state;
  const router = useRouter();
  const { login: loginUser } = useAuthStore();

  /**
   * Handles the form submission for the login form.
   * @param e - The form event.
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    dispatch({ type: "SET_LOADING", isLoading: true });

    if (!email || !password) {
      dispatch({ type: "SET_ERROR", error: "Por favor, ingresa tu email y contraseña." });
      return;
    }

    try {
      const { user } = await loginService({ email, password });
      loginUser(user);
      router.push("/dashboard");
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An unknown error occurred.";
      dispatch({ type: "SET_ERROR", error: errorMessage });
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-2xl">Iniciar Sesión</CardTitle>
          <CardDescription>
            Ingresa tu email y contraseña para acceder a tu cuenta.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="grid gap-4">
            <div className="grid gap-2">
              <label htmlFor="email">Email</label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                value={email}
                onChange={(e) => dispatch({ type: "SET_FIELD", field: "email", value: e.target.value })}
                required
                disabled={isLoading}
              />
            </div>
            <div className="grid gap-2">
              <label htmlFor="password">Contraseña</label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => dispatch({ type: "SET_FIELD", field: "password", value: e.target.value })}
                required
                disabled={isLoading}
              />
            </div>
            {error && <p className="text-sm text-red-500">{error}</p>}
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "Iniciando..." : "Iniciar Sesión"}
            </Button>
          </form>
          <div className="mt-4 text-center text-sm">
            ¿Olvidaste tu contraseña?{" "}
            <Link href="#" className="underline">
              Recuperar
            </Link>
          </div>
          <div className="mt-2 text-center text-sm">
            ¿No tienes cuenta?{" "}
            <Link href="#" className="underline">
              Regístrate
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}