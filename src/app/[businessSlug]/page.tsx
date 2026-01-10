import { notFound } from "next/navigation";
import BusinessHeader from "@/components/business/BusinessHeader";
import BusinessInfo from "@/components/business/BusinessInfo";
import ServiceList from "@/components/business/ServiceList";
import { mockBusinesses } from "@/lib/mock-data";

interface PublicBookingPageProps {
  params: Promise<{
    businessSlug: string;
  }>;
}

export async function generateStaticParams() {
  return mockBusinesses.map((business) => ({
    businessSlug: business.slug,
  }));
}

export default async function PublicBookingPage({ params }: PublicBookingPageProps) {
  const { businessSlug } = await params;
  const business = mockBusinesses.find(b => b.slug === businessSlug);

  if (!business) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      <div 
        className="w-full bg-gray-50 dark:bg-gray-950/50"
        style={{
          backgroundImage: `radial-gradient(circle at 25px 25px, #e5e7eb 2%, transparent 0%), radial-gradient(circle at 75px 75px, #e5e7eb 2%, transparent 0%)`,
          backgroundSize: `100px 100px`,
        }}
      >
        <div className="min-h-screen backdrop-blur-sm">
          <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <div className="max-w-5xl mx-auto bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden">
              <BusinessHeader business={business} />
              <div className="grid lg:grid-cols-3">
                <div className="lg:col-span-1 lg:border-r lg:border-gray-200 dark:lg:border-gray-700">
                  <BusinessInfo business={business} />
                </div>
                <div className="lg:col-span-2">
                  <ServiceList services={business.services} />
                </div>
              </div>
              <div className="p-4 text-center text-gray-500 dark:text-gray-400 text-xs border-t border-gray-200 dark:border-gray-700">
                Powered by easyTurn
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}