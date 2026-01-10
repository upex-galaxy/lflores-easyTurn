import type { Business } from "@/lib/types";
import { mockBusinesses } from "@/lib/mock-data";

/**
 * Fetches a business by its slug directly from the data source.
 * @param slug - The slug of the business to fetch.
 * @returns A promise that resolves to the Business object or null if not found.
 */
export async function getBusinessBySlug(slug: string): Promise<Business | null> {
  // In a real application, this function would fetch from a database.
  // Since we are using mock data, we can access it directly.
  const business = mockBusinesses.find((b) => b.slug === slug);

  // Simulate async behavior, like a database call
  await new Promise(resolve => setTimeout(resolve, 50)); 

  return business || null;
}
