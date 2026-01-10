import type { Business } from "@/lib/types";

/**
 * Props for the BusinessInfo component.
 */
interface BusinessInfoProps {
  /**
   * The business data to display, including contact info and description.
   */
  business: Pick<Business, "contactInfo" | "description">;
}

/**
 * A component that displays key information about a business,
 * such as its address, phone number, and description.
 * @param {BusinessInfoProps} props - The props for the component.
 */
export default function BusinessInfo({ business }: BusinessInfoProps) {
  return (
    <div className="p-6 border-b border-gray-200 dark:border-gray-700">
      <p className="text-gray-700 dark:text-gray-300 text-center mb-2">
        {business.contactInfo.address} | {business.contactInfo.phone}
      </p>
      <p className="text-gray-600 dark:text-gray-400 text-center text-sm">
        {business.description}
      </p>
    </div>
  );
}
