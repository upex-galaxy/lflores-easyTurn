import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const SearchIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
);

const CalendarCheckIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
    <line x1="16" x2="16" y1="2" y2="6" />
    <line x1="8" x2="8" y1="2" y2="6" />
    <line x1="3" x2="21" y1="10" y2="10" />
    <path d="m9 16 2 2 4-4" />
  </svg>
);

const BellIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
        <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </svg>
);


export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-20 md:py-32 lg:py-40 bg-gray-100 dark:bg-gray-800">
          <div className="container mx-auto text-center px-4 md:px-6">
            <div className="max-w-3xl mx-auto">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl text-gray-900 dark:text-gray-50">
                Bienvenido a easyTurn
              </h1>
              <p className="mt-4 text-gray-600 dark:text-gray-300 md:text-xl">
                La forma más sencilla de gestionar tus reservas y ofrecer una experiencia fluida a tus clientes.
              </p>
            </div>
            <div className="mt-8 flex justify-center gap-4">
              <Link href="/login" passHref>
                <Button size="lg">Iniciar Sesión como Negocio</Button>
              </Link>
              <Link href="/easy-turn-barbershop" passHref>
                <Button variant="secondary" size="lg">Ver Página de Ejemplo</Button>
              </Link>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">¿Cómo funciona para tus clientes?</h2>
                <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                  En tres simples pasos, tus clientes pueden reservar el servicio que necesitan.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 mt-12">
              <Card className="text-center">
                <CardHeader>
                  <div className="mx-auto bg-gray-100 dark:bg-gray-800 rounded-full p-3 w-fit">
                    <SearchIcon className="h-8 w-8 text-gray-500 dark:text-gray-400" />
                  </div>
                  <CardTitle className="mt-4">1. Encuentra tu Negocio</CardTitle>
                  <CardDescription>Los clientes acceden a tu página pública a través de un enlace único.</CardDescription>
                </CardHeader>
              </Card>
              <Card className="text-center">
                <CardHeader>
                  <div className="mx-auto bg-gray-100 dark:bg-gray-800 rounded-full p-3 w-fit">
                    <CalendarCheckIcon className="h-8 w-8 text-gray-500 dark:text-gray-400" />
                  </div>
                  <CardTitle className="mt-4">2. Elige y Reserva</CardTitle>
                  <CardDescription>Seleccionan el servicio, la fecha y la hora que más les convenga.</CardDescription>
                </CardHeader>
              </Card>
              <Card className="text-center">
                <CardHeader>
                  <div className="mx-auto bg-gray-100 dark:bg-gray-800 rounded-full p-3 w-fit">
                    <BellIcon className="h-8 w-8 text-gray-500 dark:text-gray-400" />
                  </div>
                  <CardTitle className="mt-4">3. Recibe Confirmación</CardTitle>
                  <CardDescription>Reciben una confirmación instantánea por email y ¡listo!</CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-gray-500 dark:text-gray-400">© 2025 easyTurn. Todos los derechos reservados.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Términos de Servicio
          </Link>
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Privacidad
          </Link>
        </nav>
      </footer>
    </div>
  );
}