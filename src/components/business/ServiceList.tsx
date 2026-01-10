import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Service } from "@/lib/types";

/**
 * Props for the ServiceList component.
 */
interface ServiceListProps {
  /**
   * An array of services to display.
   */
  services: Service[];
}

const ClockIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const DollarSignIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" x2="12" y1="2" y2="22" />
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
  </svg>
);

/**
 * A component that displays a list of services offered by a business.
 * @param {ServiceListProps} props - The props for the component.
 */
export default function ServiceList({ services }: ServiceListProps) {
  return (
    <div className="p-4 sm:p-6">
      <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-6 text-center">
        Nuestros Servicios
      </h2>
      <div className="grid gap-4">
        {services.length > 0 ? (
          services.map((service) => (
            <Card 
              key={service.id} 
              className="transition-all duration-300 ease-in-out hover:shadow-lg hover:bg-gray-50 dark:hover:bg-gray-800/50"
            >
              <div className="p-4 flex justify-between items-center">
                <div>
                  <CardTitle className="text-lg font-semibold">{service.name}</CardTitle>
                  <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500 dark:text-gray-400">
                    <span className="flex items-center space-x-1">
                      <ClockIcon className="w-4 h-4" />
                      <span>{service.durationMinutes} min</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <DollarSignIcon className="w-4 h-4" />
                      <span>${service.price.toFixed(2)}</span>
                    </span>
                  </div>
                </div>
                <Button disabled>Reservar</Button>
              </div>
            </Card>
          ))
        ) : (
          <p className="text-center text-gray-500 dark:text-gray-400 py-8">
            No hay servicios disponibles en este momento.
          </p>
        )}
      </div>
    </div>
  );
}

