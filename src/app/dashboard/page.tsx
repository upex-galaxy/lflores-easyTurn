"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import DashboardLayout from "./DashboardLayout";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// Helper component for a simple sparkline chart
const Sparkline = ({ data, color = "currentColor" }: { data: number[]; color?: string }) => {
  if (data.length < 2) return null;

  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min === 0 ? 1 : max - min; // Avoid division by zero
  const points = data.map((value, i) => {
    const x = (i / (data.length - 1)) * 100;
    const y = 100 - ((value - min) / range) * 100;
    return `${x},${y}`;
  }).join(" ");

  return (
    <svg viewBox="0 0 100 100" className="w-full h-8">
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="5"
        points={points}
      />
    </svg>
  );
};

/**
 * The main dashboard page for authenticated users.
 * It uses DashboardLayout to provide the main structure and auth protection.
 */
export default function DashboardPage() {
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) {
    return <div className="flex items-center justify-center min-h-screen">Cargando...</div>;
  }

  // Mock data for sparklines
  const appointmentsData = [10, 12, 8, 15, 11, 13, 12]; // Last 7 days
  const revenueData = [300, 350, 280, 400, 320, 380, 450]; // Last 7 days

  return (
    <DashboardLayout>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Citas de Hoy</CardTitle>
            <span className="text-2xl">🗓️</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-gray-500 dark:text-gray-400">+20% desde ayer</p>
            <Sparkline data={appointmentsData} color="#84cc16" /> {/* green-500 */}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ingresos del Mes</CardTitle>
            <span className="text-2xl">💰</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$4,231.89</div>
            <p className="text-xs text-gray-500 dark:text-gray-400">+15.2% desde el mes pasado</p>
            <Sparkline data={revenueData} color="#3b82f6" /> {/* blue-500 */}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Nuevos Clientes</CardTitle>
            <span className="text-2xl">👥</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+23</div>
            <p className="text-xs text-gray-500 dark:text-gray-400">este mes</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tasa de Ocupación</CardTitle>
            <span className="text-2xl">📈</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">78%</div>
            <p className="text-xs text-gray-500 dark:text-gray-400">promedio de la semana</p>
          </CardContent>
        </Card>
      </div>
      <div className="mt-8">
        <Card>
          <CardHeader>
            <CardTitle>Próximas Citas</CardTitle>
            <CardDescription>Un vistazo a tu agenda para las próximas horas.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-center text-gray-500 dark:text-gray-400">
              (Aquí irá una lista de las próximas citas)
            </p>
            <div className="flex justify-center mt-4">
              <Button disabled>Ver Calendario Completo</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}